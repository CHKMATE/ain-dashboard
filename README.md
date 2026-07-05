# 아인이 책상 리서치 대시보드 — 세팅 가이드

정적 파일 2개(index.html + data.js)로 구성된 대시보드입니다.
`index.html`을 더블클릭하면 로컬에서 바로 열립니다.

## 1. Claude Code로 관리 시작하기

```bash
# 폴더로 이동 후 Claude Code 실행
cd ain-dashboard
claude
```

CLAUDE.md에 작업 규칙이 정의되어 있어 Claude Code가 자동으로 읽고 따릅니다.
예시 지시:

- "링키플러스 1200 현재 가격 검색해서 갱신해줘"
- "노션 비교 DB와 동기화해줘" (Notion MCP 연결 시)
- "○○ 제품 후보에 추가해줘. 가격/평점/이미지 찾아서"
- "베릴레르카 탈락 처리해줘"

## 2. GitHub Pages 배포 (최초 1회, 약 5분)

```bash
git init && git add . && git commit -m "init: 대시보드 초기 버전"

# GitHub에 저장소 생성 후 (gh CLI 사용 시)
gh repo create ain-dashboard --public --source=. --push
```

GitHub 저장소 → Settings → Pages → Source를 `main` 브랜치 `/ (root)`로 설정.
1~2분 후 `https://<계정명>.github.io/ain-dashboard/` 에서 접속 가능합니다.

> 가족만 볼 수 있게 하려면: 저장소를 private으로 만들고 Cloudflare Pages
> 무료 플랜 등을 쓰거나, URL을 외부에 공유하지 않는 것으로 충분한지 판단하세요.
> (내용상 민감정보는 없습니다)

이후 업데이트는 Claude Code에게 "갱신하고 배포해줘"라고 하면
data.js 수정 → commit → push까지 처리하고, Pages가 자동 반영합니다.

## 3. 폰에서 보기

배포된 URL을 폰 브라우저에서 열고 홈 화면에 추가하면
앱처럼 사용할 수 있습니다 (iOS: 공유 → 홈 화면에 추가).

## 파일 구성

| 파일 | 역할 |
| --- | --- |
| index.html | UI (수정할 일 거의 없음) |
| data.js | 제품 데이터 (업데이트는 여기만) |
| CLAUDE.md | Claude Code 작업 규칙 |
| README.md | 이 문서 |
