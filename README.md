# Celebrimbor

작은 도구들의 패밀리 사이트. 정적 파일만 사용하며 GitHub Pages로 배포합니다.

## 앱 추가하는 법
1. `assets/apps/<id>/mark.svg`에 앱 마크를 넣는다 (`assets/brand` 규칙: 14px 라운드 스트로크, 앱별 가로 그라디언트).
2. `apps.json`에 항목을 추가한다.

```json
{ "id": "name", "name": "Name", "tagline": "한 줄 소개", "description": "부연 설명",
  "repo": "Digoro/name", "color": ["#진한색", "#연한색"] }
```

3. `main`에 푸시하면 사이트에 반영됩니다. 다운로드 버튼은 해당 저장소의 최신 릴리즈로 연결됩니다.

## 로컬 미리보기
`python -m http.server` 후 http://localhost:8000

## 글꼴
Outfit(SIL OFL 1.1)을 `assets/fonts/`에 포함합니다. 한글은 Pretendard, Noto Sans KR이 설치돼 있으면 그것을, 없으면 시스템 글꼴을 씁니다.
