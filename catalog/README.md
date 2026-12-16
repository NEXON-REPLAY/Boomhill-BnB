# 크레이지아케이드 카탈로그

크레이지아케이드 2D 그림으로 게임을 만들 때 필요한 정보를 표로 정리한 것입니다. 어떤 그림이 누구의 어떤 동작인지, 레이어를 어떤 순서로 겹치는지, 프레임을 어떤 순서와 속도로 넘기는지, 타일이 막히는지 부서지는지를 담았습니다.

> **경고: Lab Track 참가 승인을 받은 창작자만 이용할 수 있습니다.** 승인받지 않은 사내 제작, 학습, 연구, 개인 공부, 상업 등 목적과 관계없이 모든 이용을 제한합니다.

이용 조건은 [LICENSE](https://github.com/NEXON-REPLAY/Boomhill/blob/main/LICENSE) 와 [NOTICE](https://github.com/NEXON-REPLAY/Boomhill/blob/main/NOTICE) 를 따릅니다.

물풍선 게임 한 판을 바로 만들려면 [샘플 키트](https://nexon-replay.github.io/Boomhill/sample-kit/README.md)가 더 빠릅니다. 캐릭터와 테마를 넓히거나 본격적으로 만들 때 이 카탈로그를 쓰세요. 동작 이름과 그리는 기준점은 두 자료가 같습니다.

## 파일

| 파일 | 내용 |
|---|---|
| `catalog.json` | 칸 크기, 그리는 규칙, 낱말 뜻, 타일 테마 목록. 먼저 읽습니다 |
| `characters.json` | 캐릭터마다 동작, 레이어, 프레임 |
| `tiles.json` | 타일의 종류, 크기, 막힘, 부서짐, 테마 |
| `items.json` | 아이템의 이름, 쓰임, 효과 |
| `effects.json` | 물풍선, 물줄기, 물방울, 몬스터 효과 |
| `monsters.json`, `rides.json` | 몬스터와 탈것의 동작 |
| `tables/*.tsv` | 같은 내용을 줄여 표로 만든 것. 엑셀에서 열어 훑어볼 때 씁니다 |
| `catalog.js` | 웹용 로더. 의존성이 없습니다 |
| `starter.html` | 이 카탈로그만으로 만든 작은 게임 |

JSON 은 모두 `{ "items": [ ... ] }` 꼴이고 한 줄에 하나씩 들어 있습니다. `sheet` 는 그림 묶음 폴더(`catalog.json` 의 `sheets_base`)에서 본 경로이며, 뒤에 `.png` 와 `.json` 을 붙이면 그림과 프레임 표가 됩니다. 이름에 빈칸이나 `%` 가 든 파일이 있으니 주소로 쓸 때는 인코딩하세요.

## 웹에서 쓰기

```js
import { openCatalog } from './catalog.js';

const cat = await openCatalog('./');
const walk = cat.characters.get('C06').animations.walk_down;   // 배찌, 아래로 걷기
await cat.load(walk);
cat.draw(ctx, walk, timeMs, col * cat.cell, row * cat.cell);

const boxes = cat.find('tiles', { theme: '숲', kind: 'box', breakable: true });
```

## 다른 엔진에서 쓰기

1. 동작의 `frames` 를 순서대로 넘깁니다. 숫자는 프레임 표에 있는 `index` 입니다. 목록에서 몇 번째인지가 아닙니다.
2. `frame_ms` 가 숫자면 모든 프레임이 같은 시간, 목록이면 프레임마다 다른 시간입니다. `null` 은 원래 속도를 알 수 없다는 뜻이니 100ms 쯤에서 맞춰 보세요.
3. `layers` 가 있으면 적힌 순서대로 겹칩니다. 먼저 적힌 것이 아래입니다. 어떤 레이어에 그 프레임이 없거나 크기가 0이면 건너뜁니다.
4. 프레임을 (칸 왼쪽 - `center.x`, 칸 위쪽 + 39 - `center.y`) 에 그립니다. 유니티라면 피벗이 프레임 왼쪽에서 `center.x`, 위에서 `center.y` 픽셀이고, 그 피벗을 칸의 왼쪽 아래에 둡니다.
5. `team_color` 가 붙은 레이어는 팀 색이 들어가는 부분입니다. 그림은 빨강 팀 색입니다.
6. `loop` 는 권하는 값입니다.

## 타일

| 항목 | 뜻 |
|---|---|
| `kind` | `ground` 바닥, `box` 상자, `static` 고정물, `passable` 지나갈 수 있는 물체, `passable_broken` 지나갈 수 있고 부서지는 물체, `decorator` 맨 위 장식 |
| `width`, `height` | 차지하는 칸 수. 기준 칸은 왼쪽 아래이고 위와 오른쪽으로 뻗습니다 |
| `solid` | 막히면 true |
| `breakable`, `hits` | 물줄기에 부서지는지, 몇 번 맞아야 하는지 |
| `pushable` | 밀 수 있는 상자 |
| `break` | 부서지는 동작. 없으면 그냥 지우면 됩니다 |
| `open_sides`, `hides_player` | 드나들 수 있는 방향, 안에 들어가면 모습이 가려지는지. 방향이 비어 있으면 게임에서 정하세요 |
| `conveyor` | 올라선 것을 미는 방향 |
| `theme`, `set` | 테마 이름과 묶음 이름. 묶음은 같은 화풍으로 어울리는 그림 모음입니다 |
| `also` | 같은 그림이 다른 종류로도 쓰일 때 그 종류 |

## 물풍선

- 놓인 물풍선은 `Bomb__Bomb00` 의 `idle` 을 되풀이합니다.
- 물줄기는 `Bomb__Fire00` 입니다. 가운데는 `FireC` 에 세기, 줄기는 `FireL`, `FireU`, `FireR`, `FireD` 에 (세기 - 칸 수 + 1) 을 두 자리로 붙입니다. `catalog.js` 의 `streamName` 이 이 이름을 만듭니다. 줄기는 한 칸 멀어질 때마다 30ms 늦게 시작합니다.
- 갇히면 캐릭터 `trapped` 위에 `Bomb__Bubble00` 의 `trap` 을 그리고 마지막 프레임에 멈춥니다. 탈락은 `pop_die`, 구출은 `pop_rescue` 와 캐릭터 `release` 입니다.
- 캐릭터의 `throw_` 동작은 들고 있는 물풍선 자리가 비어 있습니다. 그 자리에 물풍선을 함께 그려야 온전해 보입니다.

## 알아 둘 것

- 아이템의 `name_source` 가 `original` 이면 원래 이름, `given` 이면 알아보기 쉽게 붙인 이름입니다. 이름이 없는 것은 그림을 보고 정하세요.
- 몬스터의 `id` 와 동작 이름은 그림 파일 이름에서 나눈 것입니다. `attack_before` 와 `before_attack` 은 둘 다 공격 준비 동작입니다.
- 게임 규칙 수치는 샘플 키트의 `game_defaults` 에 있습니다.
