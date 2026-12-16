<h1 align="center">Celebrimbor</h1>

<p align="center">
  꼭 필요한 기능만 담아 가볍게 만들고,<br>
  쓸수록 쓸모 있도록 끝까지 다듬습니다.
</p>

<p align="center">
  <a href="https://digoro.github.io/celebrimbor/"><b>사이트 보기 →</b></a>
</p>

<p align="center">
  <img src="assets/screenshot.png" alt="Celebrimbor 사이트 화면" width="820">
</p>

## 소개
Celebrimbor는 작은 도구들을 한곳에 모은 패밀리 사이트입니다. 같은 철학 아래 만든 앱을 한눈에 보고, 최신 릴리즈를 바로 내려받을 수 있습니다.

| 앱 | 설명 |
|---|---|
| [Bifrost](https://github.com/Digoro/bifrost) | Alt+Tab 확장 |
| [Gorae](https://github.com/Digoro/gorae) | Docker 엔진 매니저 |
| [Wally](https://github.com/Digoro/wally) | 작업 관리자 |

앞으로도 앱이 계속 추가됩니다.

## 앱 추가하는 법
1. `assets/apps/<id>/mark.svg`에 마크를 넣습니다.
2. `apps.json`에 항목을 추가합니다.

```json
{ "id": "name", "name": "Name", "tagline": "한 줄 소개", "description": "부연 설명",
  "repo": "Digoro/name", "color": ["#진한색", "#연한색"] }
```

3. `main`에 푸시하면 사이트에 반영됩니다.

## 로컬 미리보기
```
python -m http.server
```

## 글꼴
Outfit(SIL OFL 1.1)을 `assets/fonts/`에 포함합니다.
