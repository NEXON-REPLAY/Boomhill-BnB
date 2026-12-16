<picture>
  <source media="(prefers-color-scheme: dark)" srcset="assets/brand/replay-logo-dark.png">
  <source media="(prefers-color-scheme: light)" srcset="assets/brand/replay-logo-light.png">
  <img alt="REPLAY" src="assets/brand/replay-logo-light.png" width="240">
</picture>

# 크레이지아케이드 (Crazy Arcade (BnB))

물풍선으로 상대를 가두는 PC 온라인 액션 게임

> **경고: Lab Track 참가 승인을 받은 창작자만 이용할 수 있습니다.** 승인받지 않은 사내 제작, 학습, 연구, 개인 공부, 상업 등 목적과 관계없이 모든 이용을 제한합니다.

> 이용 조건은 저장소 루트의 [LICENSE](LICENSE) 와 [NOTICE](NOTICE) 를 따릅니다. 뷰어: [이 게임을 뷰어로 보기](https://nexon-replay.github.io/Boomhill/#/g/bnb). 세계관과 다른 게임은 [허브](https://nexon-replay.github.io/Boomhill/)에 있습니다.

## 폴더

| 폴더 | 내용 |
|---|---|
| `2d/` | 2D 그림: 묶음마다 폴더 하나, 그림은 PNG(여러 프레임이면 스프라이트 시트)와 아틀라스 JSON |
| `catalog/` | 카탈로그: 게임을 만들 때 쓰는 정보(동작, 레이어 순서, 타일 속성, 아이템 효과)와 로더, 작은 예제 게임 |
| `2d/manifest.json` | 파일마다 크기와 SHA-256 |

## 2D 그림

| 묶음 | 제목 | 그림 | 프레임 |
|---|---|---:|---:|
| `010_ui` | UI | 1,222 | 5,795 |
| `020_bomber` | 캐릭터 | 2,127 | 17,100 |
| `030_avatar` | 아바타, 이모션 | 9,062 | 133,723 |
| `040_tile` | 타일, 장식 | 3,404 | 9,324 |
| `050_item` | 아이템 | 144 | 413 |
| `060_effect` | 효과 | 685 | 7,033 |
| `070_monster` | 몬스터 | 1,127 | 7,205 |
| `080_hiddencatch` | 히든캐치 | 222 | 1,082 |
| | 합계 | 17,993 | 181,675 |

## 게임 제작용 카탈로그

어떤 그림이 누구의 어떤 동작인지, 어떻게 겹치고 어떤 순서로 넘기는지, 타일이 막히는지 부서지는지를 JSON 과 표로 정리했습니다. 쓰는 법은 [catalog/README.md](catalog/README.md)에 있습니다.

형식은 [허브 저장소의 docs/format.md](https://github.com/NEXON-REPLAY/Boomhill/blob/main/docs/format.md), 쓰는 법은 [자료 안내](https://nexon-replay.github.io/Boomhill/guide.html)에 있습니다.
