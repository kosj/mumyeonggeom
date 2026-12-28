# itch.io에 올리는 순서

올리고 공개하는 일은 직접 한다. 필요한 것은 다음 네 가지다.

| 준비물 | 어디 있나 |
| --- | --- |
| 게임 zip | `python3 tools/pack_itch.py` → `build/the-nameless-sword-itch.zip` |
| 표지, 배너, 실행 단추 배경 | `itch/cover.gif`(움직임), `itch/banner.gif`(움직임), `itch/embed_bg.jpg` |
| 페이지 전체 배경 | `itch/page_bg.jpg` |
| 화면 캡처 여섯 장(영어 화면) | `itch/shots/` |
| 붙일 글(영어·한국어), 태그 | `itch/PAGE.md` |
| Devlog 글(영어)과 그림 | `itch/DEVLOG.md`, `itch/devlog/` |

## 1. 새 프로젝트

1. itch.io에 로그인하고 오른쪽 위 이름 옆 화살표 → **Upload new project**.
2. **Title**, **Project URL**, **Short description**에 `itch/PAGE.md`의 글을 붙인다.
3. **Classification**: Games.
4. **Kind of project**: **HTML**. 이것을 골라야 브라우저에서 바로 실행된다.
5. **Release status**: Released.
6. **Pricing**: 처음에는 **No payments**를 권한다. 후원을 받으려면 먼저 아래 '돈을 받기 전에'를 본다.

## 2. 파일

1. **Upload files**로 zip을 올린다.
2. 올라간 파일 아래 **This file will be played in the browser**를 켠다.

itch.io의 HTML5 한도는 푼 크기 500MB, 파일 1,000개, 파일 하나 200MB, 경로 240자다([공식 안내](https://itch.io/docs/creators/html5)). 이 게임은 약 70MB, 450개라 넉넉하다. `pack_itch.py`가 만들 때마다 다시 잰다.

## 3. Embed options

| 항목 | 값 |
| --- | --- |
| How should your project be run in your page? | Embed in page |
| Viewport dimensions | 1280 × 720 |
| Mobile friendly | 켬. 방향(Orientation)은 Default |
| Automatically start on page load | 끔 |
| Fullscreen button | 켬 |
| Enable scrollbars | 끔 |
| SharedArrayBuffer support | 끔 (쓰지 않는다) |

## 4. 설명과 분류

1. **Description**에 `itch/PAGE.md`의 긴 글을 붙인다.
2. **Genre**, **Tags**를 넣는다. **Metadata**에서 언어와 입력 방식을 고른다.
3. **AI generation disclosure**: **Yes**를 고르고 **Graphics, Sound, Text & Dialog, Code**를 모두 켠다. 게임에는 의무가 아니지만(에셋은 의무), 이 게임은 네 가지를 모두 AI로 만들었으니 밝히는 것을 권한다. 고르면 AI Generated 태그가 저절로 붙는다.
4. **Cover image**에 `cover.gif`(630×500, 2.4MB. 멈춰 보이면 `cover_anim.png`, 그것도 안 되면 `cover.png`. 목록에서는 마우스를 올려야 움직인다는 보고가 있었다), **Screenshots**에 `itch/shots/`의 그림을 번호 순서대로 올린다.
5. **Community**: Comments를 권한다.
6. **Visibility & access**: 먼저 **Draft**로 두고 저장한다.

## 5. 꾸미기 (저장한 뒤 페이지 위의 Edit theme)

| 항목 | 값 |
| --- | --- |
| Background | `#120e0c` |
| Background 2 (본문 판) | `#1c1613` |
| Text | `#f1e7d3` |
| Link | `#d8b56a` |
| Button | `#a8231b` |
| Banner | `banner.gif` |
| Embed background | `embed_bg.jpg` |
| Background image | `page_bg.jpg`. 반복(Repeat) 없음, 정렬(Align) 가운데, 고정(Fixed) 켬 |

배너는 세 가지가 있다. `banner.gif`(1920×640, 2.7MB)를 먼저 올리고, 저장한 뒤 페이지를 새로 열어 움직이는지 본다. itch.io가 그림을 줄이면서 GIF의 첫 장만 보여 준다는 보고가 있었다. 멈춰 있으면 `banner_anim.png`(움직이는 PNG, 960×320, 0.8MB), 그것도 멈춰 있으면 움직이지 않는 `banner.png`를 쓴다.

`page_bg.jpg`(2560×1440, 0.3MB)는 본문 양옆 여백에 보이는 그림이다. itch.io는 배경을 화면에 맞춰 늘리지 않으므로, 가장자리가 바탕색 `#120e0c`로 스며들게 그렸다. Background 색을 바꾸면 그림의 경계가 드러난다.

## 6. 공개하기 전에

Draft인 채로 자기 페이지를 열어 한 번씩 본다.

- [ ] Run game을 눌러 제목 화면이 나온다
- [ ] 첫 클릭 뒤 음악이 들린다
- [ ] Space로 다섯 줄쯤 넘기고 새로고침하면 Continue가 보인다
- [ ] 톱니 → Full Screen이 된다
- [ ] 1장 끝의 수련 장면에서 3D 전투가 부드럽게 나온다
- [ ] 휴대폰에서 열어 세로와 가로로 한 번씩 본다

다 되면 Visibility를 **Public**으로 바꾸고 저장한다.

## 새 판을 올릴 때

1. `python3 tools/build.py --strict`, `python3 tools/pack_itch.py`를 차례로 돌린다.
2. 새 zip을 올리고 **This file will be played in the browser**를 켠 다음, 예전 파일을 지운다.
3. 보던 사람의 저장은 주소가 같으면 남는다. 대본의 줄 수가 바뀐 판은 이어 보던 자리가 조금 어긋날 수 있다.

## 돈을 받기 전에

- **ElevenLabs**(대사 음성 38줄, 이벤트 컷 5장): 유료 요금제에서 만든 것은 상업 이용이 된다([도움말](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform)). 무료 요금제에서 만든 것은 되지 않는다.
- **VARCO 3D·VARCO Sound**(그림, 3D 모델, 음악, 효과음, 음성 7줄): 공개된 약관 문서를 찾지 못했다. 서비스에 로그인해 이용약관의 **상업 이용**과 **표기 의무**를 직접 확인한다. 확인하기 전에는 후원과 판매를 켜지 않는다.
- 소개 글의 "Powered by VARCO Sound" 한 줄은 VARCO Sound가 권하는 표기라 넣어 두었다. 약관에서 필요 없다고 확인되면 지워도 된다.
- itch.io에서 돈을 받으려면 계정의 Payouts에서 정산 방법과 세금 정보를 먼저 넣어야 한다.
