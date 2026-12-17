// 크레이지아케이드 카탈로그 로더. 의존성 없음, ES module.
//
//   import { openCatalog } from './catalog.js';
//   const cat = await openCatalog('./');
//   await cat.load(cat.characters.get('C06').animations.walk_down);      // 쓸 동작만 골라 그림을 읽는다
//   cat.draw(ctx, cat.characters.get('C06').animations.walk_down, tMs, x, y);
//
// x, y 는 칸의 왼쪽 위 픽셀이다. 칸 사이를 움직이는 것은 소수 좌표를 그대로 넘긴다.

const KINDS = ['characters', 'tiles', 'items', 'effects', 'monsters', 'rides'];
const FALLBACK_MS = 100; // 프레임 시간이 null(알 수 없음)일 때 쓰는 값

export async function openCatalog(base = './', options = {}) {
  const at = (p, b) => new URL(p, b).href;
  const root = at(base, location.href);
  const json = async (u) => { const r = await fetch(u); if (!r.ok) throw new Error(`${r.status} ${u}`); return r.json(); };
  const info = await json(at('catalog.json', root));
  const sheetsBase = options.sheets ? at(options.sheets, location.href) : at(info.sheets_base, root);
  const cat = { info, cell: info.cell_size };
  await Promise.all((options.kinds ?? KINDS).map(async (k) => {
    cat[k] = new Map((await json(at(k + '.json', root))).items.map((r) => [r.id, r]));
  }));

  const sheets = new Map();
  const loading = new Map();
  const fileOf = (sheet, ext) => at(sheet.split('/').map(encodeURIComponent).join('/') + ext, sheetsBase); // 이름에 빈칸이나 % 가 든 파일이 있다
  const layersOf = (clip) => clip.layers ?? [{ sheet: clip.sheet }];

  // 그림과 프레임 표를 읽는다. 동작(clip), 또는 { sheet } 를 여러 개 넘길 수 있다.
  cat.load = (...clips) => Promise.all(clips.flat().flatMap(layersOf).map(({ sheet }) => {
    if (!loading.has(sheet)) {
      loading.set(sheet, (async () => {
        const image = new Image();
        image.src = fileOf(sheet, '.png');
        const [atlas] = await Promise.all([json(fileOf(sheet, '.json')), image.decode()]);
        sheets.set(sheet, { image, frames: new Map(atlas.frames.map((f) => [f.index, f])) });
      })().catch((e) => { loading.delete(sheet); throw e; }));   // 실패한 그림은 다음 load 때 다시 읽는다
    }
    return loading.get(sheet);
  }));

  const msAt = (clip, i) => (Array.isArray(clip.frame_ms) ? clip.frame_ms[i] : clip.frame_ms) ?? FALLBACK_MS;
  cat.duration = (clip) => clip.frames.reduce((sum, _, i) => sum + msAt(clip, i), 0);

  // t 시점의 프레임 번호. 반복하지 않는 동작이 끝나면 null, hold 면 마지막 프레임.
  cat.frameAt = (clip, t, { loop = clip.loop ?? false, hold = false } = {}) => {
    const total = cat.duration(clip);
    if (loop) t = ((t % total) + total) % total;
    if (t < 0) return null;
    for (let i = 0; i < clip.frames.length; i++) { t -= msAt(clip, i); if (t < 0) return clip.frames[i]; }
    return hold ? clip.frames.at(-1) : null;
  };

  // 한 프레임을 그린다. 레이어가 있으면 적힌 순서대로 겹친다. 그린 프레임 번호를 돌려준다.
  cat.draw = (ctx, clip, t, x, y, opts = {}) => {
    const index = cat.frameAt(clip, t, opts);
    if (index === null) return null;
    for (const { sheet } of layersOf(clip)) {
      const s = sheets.get(sheet);
      if (!s) throw new Error('먼저 load 해야 하는 그림: ' + sheet);
      const f = s.frames.get(index);
      if (!f || f.empty) continue;
      const c = f.center ?? { x: 0, y: 0 };
      ctx.drawImage(s.image, f.x, f.y, f.w, f.h, Math.round(x - c.x), Math.round(y + info.anchor_y - c.y), f.w, f.h);
    }
    return index;
  };

  // 조건에 맞는 것만: cat.find('tiles', { theme: '숲', kind: 'box', breakable: true })
  cat.find = (kind, where) => [...cat[kind].values()].filter((r) => Object.entries(where).every(([k, v]) => r[k] === v));
  return cat;
}

// 물줄기 동작 이름. dir: 'C' 가운데, 'L' 'U' 'R' 'D'. d: 터진 칸에서 몇 칸째. power: 물줄기 길이.
export const streamName = (dir, d, power) =>
  `Fire${dir}${String(Math.min(10, Math.max(1, dir === 'C' ? power : power - d + 1))).padStart(2, '0')}`;
