# LB 모텔 웹사이트

경북 구미시 선산읍 LB 모텔(엘비모텔) 소개 사이트. https://lb-motel.vercel.app

## 스택

React 19 · React Router · Vite · Tailwind CSS 4 · Motion(스크롤 애니메이션) · Lenis(부드러운 스크롤)

## 실행

```bash
npm install
npm run dev      # 개발 서버
npm run build    # 타입 체크 + 빌드 + 라우트별 정적 HTML(prerender) + sitemap.xml 생성
npm run preview  # 빌드 결과 확인 (preview 서버는 /rooms/ 처럼 끝에 / 를 붙여야 해당 HTML을 줌)
```

## 구조

- `src/data/site.ts` — 연락처, 페이지별 SEO 제목/설명, 객실·서비스 목록. 내용 수정은 여기서.
- `src/entry-server.tsx` + `scripts/prerender.js` — 빌드 시 각 라우트를 HTML로 미리 렌더링해 검색엔진이 JS 없이 본문과 메타를 읽게 함.
- `index.html` — 공통 메타, Open Graph, 구조화 데이터(JSON-LD).
