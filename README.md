# 무명검(無名劍) · The Nameless Sword

브라우저에서 바로 하는 무협 비주얼 노벨. 서장과 6장, 엔딩 4개, 3D 전투 연출 7회.
**기본 언어는 영어**이고, 타이틀 화면 아래에서 한국어로 바꿀 수 있다(고른 언어는 기억한다).

> 대하 십칠 년 섣달, 운주 청운문에 눈이 내렸다. 열두 살의 무진은 그 밤을 숨소리로 기억한다.
> 아버지가 남긴 말은 하나뿐이었다. "숨을 세어라."

사랑, 배신, 반전, 그리고 내공 없는 아이가 '숨 한 번'의 검으로 강해지는 이야기.

## 해 보기

로컬에서는 웹 서버로 띄워서 연다(파일을 바로 열면 3D 전투와 움직이는 스탠딩을 불러오지 못한다).

```bash
python3 -m http.server 8000
# http://localhost:8000/ 을 연다
```

GitHub Pages(Settings → Pages → `main` / 루트)를 켜면 저장소 그대로 게임 주소가 된다. 휴대폰 세로·가로 화면도 지원한다.

## 무엇이 들어 있나

- **움직이는 스탠딩**: 인물 그림 한 장을 WebGL로 휘어 숨·고개·머리카락·눈 깜박임을 준다(5명, 표정 3~6가지).
  눈 감은 그림은 표정마다 눈 부분만 바꿔 만들어 깜박일 때 눈썹이 움직이지 않는다. 눈썹이 크게 움직이는 표정(화남·놀람·진지 등)은 깜박이지 않는다(`game.json`의 `noblink`, `bex`).
- **연출**: 장면이 바뀔 때 먹이 번지는 전환, 붓글씨로 찍히는 초식 이름과 장 제목.
- **무진의 칼은 이야기를 따라간다**: 배신 전투에서 백리현의 세 번째 일격에 실제로 반이 부러져 칼끝이 날아가고, 깨달음 수련은 매화 가지, 그 뒤 두 전투는 반으로 다시 벼린 짧은 검(game.json `battles.<id>.a`: `mj`, `mjb`, `mjh`).
- **3D 전투 7회**: 같은 화풍의 3D 인물이 대화 장면의 배경 그림 위에서 싸운다. 조작 없이 흐르는 연출이고(건너뛰기 가능), 히트스톱·검기·먹물·느린 화면으로 타격을 보여 준다.
- **분기**: 선택에 따라 협(俠)·패(覇)·은(隱)·비(悲) 네 엔딩. 지난 장 다시 보기, 장면 갤러리, 엔딩 목록.
- **소리**: 배경음 8곡, 효과음 14종, 핵심 대사 음성 7줄(영어·한국어 따로).

## 폴더

| 경로 | 내용 |
| --- | --- |
| `index.html` | 게임(빌드 결과). 엔진·대본·설정이 한 파일에 들어 있다 |
| `battle.js` | 3D 전투(빌드 결과, three.js 포함). 전투 장면에서만 불러온다 |
| `game.json` | 작품 설정: 인물, 장면, 소리, 전투, 엔딩, 화면 문구 |
| `script/s00.txt … s60.txt` | 장별 대본 |
| `tools/` | 빌드 도구와 엔진 틀(`engine.html`, `ext/` 스탠딩·먹 번짐·연출, `skin.css`) |
| `i18n/strings.json`, `i18n/en.js` | 문장 목록(한국어 원문 + 영어 번역)과 빌드가 만든 영어 파일 |
| `images/anim/` | 배경 15장 + 이벤트 컷 16장(1280×720). 같은 이름의 `.avif`(약 절반 크기)를 여는 브라우저는 그것을 받는다 |
| `images/ch/` | 스탠딩(5명 × 표정)과 눈 감은 그림(`<인물>_blink`, 표정별 `<인물>_<표정>_blink`) |
| `audio/` | 배경음·효과음·음성 |
| `b3d/` | 3D 모델 3개와 모션: meshoptimizer로 압축한 바이트를 base64로 담은 JSON(모델 하나 1.2MB → 0.58MB, gzip 0.42MB) + WebP 텍스처 |
| `battle-src/` | 3D 전투 소스와 도구(아래) |

## 고치고 다시 만들기

대본·설정·그림·소리를 바꾼 뒤:

```bash
python3 tools/build.py --strict     # 대본 검사 → index.html. 빠진 파일이 있으면 실패
```

3D 전투(안무, 카메라, 효과)를 바꾼 뒤:

```bash
cd battle-src
npm ci
npm run build                       # src/ → ../battle.js
```

| `battle-src/` | 내용 |
| --- | --- |
| `src/scripts.js` | 전투 7개의 안무(누가 어떤 동작으로 치고, 맞고, 피하는지, 자막, 카메라) |
| `src/battle.js` | 전투 엔진: 인물·장소 설정(`CHAR`, `ARENA`), 타격, 카메라 구도, 히트스톱 |
| `src/fighter.js` | 모델·모션으로 인물 만들기, 윤곽선, 주먹 쥐기 |
| `src/sword.js` | 칼 모델: 검(양날, 마름모 단면, 곡선 코등이, 끈 감은 손잡이, 수술)과 도(외날, 휜 넓은 칼날, 원반 코등이), 매화 가지. 칼을 부러뜨리는 `snap`. 수술은 칼을 따라 흔들린다 |
| `src/assets.js` | 모델·텍스처·모션 불러오기(압축 풀기). 전투와 클로즈업 검사가 함께 쓴다 |
| `src/fx.js` | 입자, 검광(휘두르는 칼끝 바로 뒤를 실시간으로 따라 자라는 가는 빛, 막히면 닿는 데서 멈춤), 먹 얼룩, 충격파 |
| `clips/`, `clip_table.json`, `pack_clips.py` | 모션 원본에서 쓸 구간만 잘라 `../b3d/clips.json`으로 묶는다 |
| `hitpos.py` | 칼끝이 닿는 순간의 위치를 재서 `clip_table.json`에 적는다(공격자가 설 거리와 각도) |
| `dbg.py`, `debug.html`, `src/debug.js` | 손·검 클로즈업 대조표(`blade` 옵션: 칼 전체를 눕혀 보기) |
| `battle_qa.py` | 전투를 한 칸씩 돌리며 검사하고 대조표를 만든다 |
| `export.mjs` | VARCO 리깅 GLB → 모델 JSON, 모션 GLB → 클립 원본(GLB는 저장소에 없다) |
| `b3d_src/`, `pack_models.mjs` | 압축 전 모델·모션 JSON과, 그것을 게임의 `b3d/`로 압축하는 도구 |

모션 구간이나 닿는 순간을 바꿨다면:

```bash
python3 hitpos.py clip_table.json
python3 pack_clips.py clip_table.json b3d_src/clips.json
node pack_models.mjs b3d_src ../b3d mj bh ng     # 모델·모션을 압축해 게임 b3d/ 로
```

배경 그림을 바꾸면 AVIF도 다시 만든다: `python3 -c "from PIL import Image; Image.open('images/anim/bg_x.jpg').save('images/anim/bg_x.avif', quality=62, speed=6)"`

## 검사

Python 3, Pillow, Playwright(`pip install pillow playwright && playwright install chromium`)가 필요하다.

```bash
python3 tools/build.py --strict
python3 battle-src/battle_qa.py --game . --out qa                    # 가로 화면
python3 battle-src/battle_qa.py --game . --out qa_p --size 390x844   # 세로 화면
python3 battle-src/battle_qa.py --game . --out qa --hit-sheet --no-shots   # 타격마다 크게 찍어 검·검기 방향 보기
```

`battle_qa.py`는 빌드가 만든 `build/S.gen.js`를 읽는다. 목·머리 꺾임, 발 뜸, 두 인물 겹침, 순간 이동, 타격 때 칼날과 상대의 거리, 타격 이펙트가 칼날에서 떨어진 거리(0.2 넘으면 실패), 합 사이에 둘 다 가만히 서 있는 시간(1.6초 넘으면 실패), 페이지 오류, 전투 뒤 다음 대사로 넘어가는지를 잰다. 0.4초마다·타격마다 찍은 대조표(`qa/*.jpg`)는 사람이 본다.

자동 플레이로 모든 엔딩에 가는지, 화면 크기별로 글자가 잘리지 않는지, 화면을 벗어나면 소리가 멈추는지는 [kosj/sklls](https://github.com/kosj/sklls)의 `game-dev/web-visual-novel`, `web-frontend/web-game-mobile-polish` 스킬에 있는 `playtest.py`, `layout_check.py`, `check_background_audio.py`로 본다.

## 성능

```bash
python3 tools/perf.py --game . --out perf.json     # 휴대폰 흉내(390×844 @3x, CPU 4배 느리게, 4G): 받는 용량, 첫 화면, 장면·전투 프레임, 메모리
python3 tools/perf_trace.py --game .               # 병목 찾기: 스레드별 바쁜 시간, 메인 스레드 일의 종류(스크립트·페인트·커밋…), JS 함수별 시간
```

**이 환경의 한계.** 헤드리스 크롬은 GPU가 없어 화면 합성까지 CPU(소프트웨어 합성)로 한다. 그래서 WebGL 캔버스를 매 프레임 CPU로 읽어 오고(`GLES2::ReadPixels`가 메인 스레드의 절반 이상), 큰 레이어를 움직이는 비용이 실제 휴대폰보다 훨씬 크게 나온다. fps는 같은 조건의 전후 비교로만 보고, 판단은 '메인 스레드가 매 프레임 다시 그리는가(페인트)', '가려진 것을 그리는가', '필터를 매 프레임 계산하는가'처럼 기기와 상관없는 기준으로 한다.

2026-12-17 측정(헤드리스 크롬은 GPU 대신 CPU로 그려 프레임 수는 실제 휴대폰보다 낮게 나온다. 고치기 전후 비교용):

| 항목 | 전 | 후 |
| --- | --- | --- |
| 전체 받는 용량 | 33.7MB | 28.3MB |
| 타이틀까지 받는 양 / 첫 그림 | 2.1MB / 1.2초 | 1.4MB / 0.75초 |
| 대화 장면 프레임 | 12.6fps | 21~24fps |
| 전투 불러오기(미리 받기 없이 / 이야기 중 미리 받은 뒤) | 10.9초, 8.6MB | 4.3초, 1.5MB / 2.2초, 0.1MB |
| 전투 메모리(JS) | 18.4MB | 6.9MB |

- 전투(battle.js, 모델, 모션, 그림)는 같은 장·다음 장에 전투가 있으면 이야기 도중 한가할 때 미리 받는다(타이틀 화면에서는 받지 않는다).
- 느린 기기에서는 전투와 인물 무대가 그리는 해상도를 스스로 낮춘다(평균 프레임 24ms 넘으면 2 → 1.5 → 1.25 → 1).
- 배경음(곡당 약 2MB, 80kbps)은 장면이 바뀔 때 그 곡만 받는다.

2026-12-19 병목 찾기(`perf_trace.py`)와 고친 것:

| 찾은 것 | 원인 | 고친 것 | 측정 |
| --- | --- | --- | --- |
| 세로 화면 대화 장면에서 메인 스레드가 매 프레임 배경을 다시 그림 | 배경 좌우 흐름(pan)이 `object-position` 애니메이션 | 그림을 높이에 맞춘 넓은 상자로 두고 `transform`만 움직임(컨테이너 단위 `cqw`) | 페인트 22 → 0ms/초 |
| 화면 둘레 흐린 배경 | CSS `blur(30px)`를 휴대폰 3배 화면에서 매 프레임 계산 | 그림을 16×9로 줄였다 늘린 작은 그림을 한 번 만들어 깜 | 합성 −110ms/초(이 환경) |
| 전투 중에도 뒤의 장면·눈비 입자가 돎 | 전투 화면이 불투명한데 아래 층을 그대로 둠 | 전투 동안 장면·입자·스탠딩을 숨기고 입자를 멈춤 | 전투 fps 5.2 → 7.6, 프레임당 JS 26 → 18ms |
| 전투 배경판 | 매 프레임 움직이는 화면 1.2배 크기 판에 `saturate(.92)` 필터 | 필터 뺌(눈으로 거의 같음) | 합성 −50ms/초 |
| 눈·비 입자 캔버스 | 화면 전체를 2배 해상도로 매 프레임 지우고 그림 | 1.5배로 낮춤(흐릿한 입자라 차이 없음) | 픽셀 44% 감소 |

전투 한 프레임은 갱신 0.1ms, 그리기 포함 약 2ms(감속 없음), 그리기 호출 31번·삼각형 16만 개로 병목이 아니다. 세로 화면 대화 장면의 fps는 이 환경에서 21.5 → 17로 오히려 낮게 나온다: 넓어진 배경 레이어를 CPU가 합성하기 때문이다. 실제 휴대폰은 GPU가 합성하므로 매 프레임 다시 그리기가 없어진 쪽이 가볍다.

### 끊김 고치기 (2026-12-19)

전투를 1/60초씩 넘기며 뼈·칼끝·카메라를 기록해(`battle-src`의 검사 도구와 sklls `web-3d-fight-scene/scripts/motion_probe.py`) 원인을 찾았다.

| 원인 | 고친 것 | 측정(고치기 전 → 후) |
| --- | --- | --- |
| 동작 데이터가 초당 30장 + 직선 보간, 슬로모션이 전투의 1/4 | 불러올 때 떨림을 거르고(느린 곳은 세게) Catmull-Rom으로 초당 120장 채움 | 칼끝 저크 평균 14.6~24.8 → 9.5~11.5mm |
| AI 동작의 떨림 | 위와 같음 | 대기 중 머리 떨림 1.0~1.7 → 0.4~1.3mm |
| 0.06~0.14초 선형 섞기로 동작 전환 | 관성 전환(inertialization): 바로 바꾸고 차이를 5차 곡선으로 줄임, 모든 뼈가 같은 곡선 | 전환 프레임 가속 최대 473 → 106mm(결전), 1114 → 140mm(대련) |
| 이펙트 재질을 버릴 때마다 셰이더 재컴파일 | 재질 재사용 + 불러오는 화면에서 `compileAsync`로 미리 컴파일하고 한 번 그림 | 전투 중 셰이더 프로그램 수 변화 29번 → 0번 |
| 효과음마다 `new Audio()` | Web Audio로 미리 풀어 둔 소리 재생(음성만 `<audio>`) | 효과음 14종 버퍼 재생 |
| 칼날 기준점이 갱신되지 않음(주석 안에 들어간 줄) | 되살림 | 이펙트가 칼날 가운데~끝에 |
| 장면 그림을 다 풀기 전에 바꿈 | `img.decode()` 뒤에 바꿈 | — |

전투를 불러오는 시간은 동작 다듬기와 미리 컴파일 때문에 CPU 4배 감속에서 약 0.5초 늘었다(불러오는 화면 뒤에서 한다). 읽은 대사 건너뛰기(메뉴, S 키)도 넣었다: 이미 본 줄만 빠르게 넘기고 처음 보는 줄·선택지·연출에서 멈춘다.

## 만든 방법

| 부분 | 도구 |
| --- | --- |
| 이야기, 대본, 엔진, 3D 전투 코드 | Claude |
| 캐릭터 시트, 스탠딩·표정, 배경, 이벤트 컷 11장 | VARCO 3D (이미지 생성·편집) |
| 이벤트 컷 5장 | ElevenLabs (gpt-image-2.5-sunburst, 캐릭터 시트·배경을 참조로) |
| 3D 모델, 자동 리깅, 모션 | VARCO 3D (Generate3D, Rig, Animate) |
| 배경음 8곡, 효과음 14종 | VARCO Sound — Powered by VARCO Sound |
| 대사 음성 7줄 × 2개 언어 | ElevenLabs (eleven_v4) |
| 영어 번역 | Claude |
| 3D 그리기 | [three.js](https://threejs.org/) r187 (MIT) |
| 3D 모델 압축 해독 | [meshoptimizer](https://github.com/zeux/meshoptimizer) 참조 해독기 (MIT, 저작권 표시는 `battle.js` 안에 남김) |
| 글꼴 | Google Fonts: Cormorant Garamond, EB Garamond, Gowun Batang, Gowun Dodum, Nanum Brush Script, Nanum Pen Script, Noto Serif KR (SIL OFL) |

만드는 절차와 겪은 문제는 [kosj/sklls](https://github.com/kosj/sklls)의 `game-dev/web-visual-novel`, `game-dev/web-3d-fight-scene` 스킬에 정리했다.

## 이용 조건

라이선스는 아직 정하지 않았다. 생성 도구로 만든 그림·소리를 상업적으로 배포하기 전에는 VARCO와 ElevenLabs의 그때 약관을 확인한다.
