// ============================================================
// 아인이 책상 리서치 — 제품 데이터
// 제품 추가/가격 변경 시 이 파일만 수정하세요.
// 스키마: n(제품명) cat(책상|의자) brand type w(폭cm|null)
//         p(가격원|null) r(평점|null) rv(리뷰수|null)
//         s(1순위|후보|보류|탈락) d(특징) img(이미지URL|null) u(구매링크)
// ============================================================

// 가족 공유 저장소 (GET/PUT 가능한 JSON 엔드포인트).
// url이 null이면 좋아요/숨김/방 정보가 각 기기(localStorage)에만 저장된다.
const SYNC = {
  url: "https://ain-dashboard-a1e68-default-rtdb.asia-southeast1.firebasedatabase.app/ainDesk.json"
};

const META = {
  lastUpdated: "2026-07-05",
  note: "가격·평점은 조사 시점 기준, 판매처에 따라 상이"
};

const PRODUCTS = [
{n:"일룸 링키플러스 4단 측판형 책상 세트 1200",cat:"책상",brand:"일룸",type:"전면책장형 세트",w:120,p:599000,r:null,rv:null,s:"후보",d:"초등 입학 국민 책상. 파스텔톤, 포밍범퍼 안전마감, 가방걸이 옵션. 테두리 손때 관리 필요",img:"https://www.iloom.com/upload/product/20251112/_9b0102bb-1618-4930-b790-48e0aa6674e4.jpg",u:"https://www.iloom.com/product/item.do?categoryNo=23"},
{n:"일룸 링키S 1000폭 4단 측판형 세트",cat:"책상",brand:"일룸",type:"전면책장형 세트",w:100,p:429000,r:5.0,rv:6,s:"후보",d:"링키 보급형. 좁은 방에 적합한 1000폭",img:"https://www.iloom.com/upload/product/20251112/_9b0102bb-1618-4930-b790-48e0aa6674e4.jpg",u:"https://www.ssg.com/search.ssg?query=일룸링키"},
{n:"일룸 링키플러스 스마트데스크 세트 1200 (각도조절)",cat:"책상",brand:"일룸",type:"각도조절",w:120,p:769000,r:null,rv:null,s:"후보",d:"상판 각도조절로 독서·그리기 자세 교정. 모니터 선반+수납서랍+멀티탭",img:"https://www.iloom.com/upload/product/20251112/_40088149-0564-416d-b7cb-9260c3629d8a.jpg",u:"https://www.iloom.com/product/item.do?categoryNo=23"},
{n:"일룸 링키플러스 6단 모션데스크 세트 1200",cat:"책상",brand:"일룸",type:"모션데스크",w:120,p:1499000,r:null,rv:null,s:"보류",d:"높이조절 풀옵션. 유아~성인 커버하지만 가격 부담 큼",img:null,u:"https://www.iloom.com/product/item.do?categoryNo=23"},
{n:"일룸 로이 5단 다리형 책상 세트 1400",cat:"책상",brand:"일룸",type:"전면책장형 세트",w:140,p:769000,r:null,rv:null,s:"후보",d:"디자인 어워드 수상, 초/중등 베스트셀러. 뉴트럴 톤으로 고학년까지",img:"https://www.iloom.com/upload/product/20231103/_10a1ce5b-ea8c-48a5-8dce-8ed081472d18.jpg",u:"https://www.iloom.com/product/item.do?categoryNo=23"},
{n:"일룸 로이 단독책상 1160",cat:"책상",brand:"일룸",type:"단독책상",w:116,p:219000,r:null,rv:null,s:"후보",d:"다리형 심플 책상. 기존/별도 책장과 조합 시 개방감+예산 절감",img:"https://www.iloom.com/upload/product/20231103/_10a1ce5b-ea8c-48a5-8dce-8ed081472d18.jpg",u:"https://www.iloom.com/product/item.do?categoryNo=23"},
{n:"한샘 티오 일반 책상 120",cat:"책상",brand:"한샘",type:"단독책상",w:120,p:130200,r:null,rv:null,s:"후보",d:"최저가 브랜드 단독책상",img:null,u:"https://store.hanssem.com/category/20167"},
{n:"한샘 티오 멀티 일자책상 세트 5단 159",cat:"책상",brand:"한샘",type:"전면책장형 세트",w:159,p:502480,r:5.0,rv:1,s:"후보",d:"브랜드 중 사이즈 큰 편, 이동형 선반",img:null,u:"https://store.hanssem.com/category/20167"},
{n:"한샘 티오 멀티 단독책상 세트 6단 179",cat:"책상",brand:"한샘",type:"전면책장형 세트",w:179,p:682620,r:5.0,rv:1,s:"보류",d:"6단 대형. 방 크기 여유 있을 때",img:null,u:"https://store.hanssem.com/category/20167"},
{n:"리바트 꼼므 주니어 각도조절 책상세트",cat:"책상",brand:"리바트",type:"각도조절",w:120,p:435530,r:5.0,rv:1,s:"후보",d:"브랜드 각도조절 중 가성비. 핸들바 높이조절 라인은 52~77cm(유아~성인)",img:null,u:"https://www.ssg.com/"},
{n:"리바트 꼼므 주니어 1200 책상세트",cat:"책상",brand:"리바트",type:"전면책장형 세트",w:120,p:304000,r:4.4,rv:5,s:"후보",d:"브랜드 책상세트 중 저렴한 편",img:null,u:"https://www.ssg.com/"},
{n:"이케아 피플레르카 PIPLÄRKA 80",cat:"책상",brand:"이케아",type:"각도조절",w:80,p:119000,r:4.8,rv:47,s:"후보",d:"상판 20도 기울임+5단계 높이조절. 저학년용 소형",img:"https://www.ikea.com/kr/ko/images/products/piplaerka-desk-tiltable__1115620_pe872163_s5.jpg",u:"https://www.ikea.com/kr/ko/cat/childrens-desks-24714/"},
{n:"이케아 베릴레르카 BERGLÄRKA 120",cat:"책상",brand:"이케아",type:"각도조절",w:120,p:279000,r:4.6,rv:48,s:"후보",d:"상판 30도 기울임+높이조절 핸들+페그보드 수납. 실물 내구감은 매장 확인 권장",img:"https://www.ikea.com/kr/ko/images/products/berglaerka-desk-white-tiltable__1115662_pe872198_s5.jpg",u:"https://www.ikea.com/kr/ko/cat/childrens-desks-24714/"},
{n:"이케아 폴 PÅHL 96",cat:"책상",brand:"이케아",type:"단독책상",w:96,p:79900,r:4.7,rv:24,s:"후보",d:"3단계 높이조절 최저가 성장형",img:"https://www.ikea.com/kr/ko/images/products/pahl-desk-white-turquoise__1031726_pe836636_s5.jpg",u:"https://www.ikea.com/kr/ko/cat/childrens-desks-24714/"},
{n:"루나랩키즈 바른자세 책상 기본형",cat:"책상",brand:"루나랩키즈",type:"각도조절",w:null,p:199000,r:4.9,rv:11,s:"후보",d:"온라인 전문 브랜드. 높이+각도조절 가성비 (배송비 2만원 별도)",img:null,u:"https://lunalabkids.co.kr/kidsdesk"},
{n:"라베스토 CD03S 높이각도조절",cat:"책상",brand:"라베스토",type:"각도조절",w:null,p:314100,r:5.0,rv:1,s:"후보",d:"온라인 가성비 각도·높이조절",img:null,u:"https://www.ssg.com/"},
{n:"시디즈 링고 2세대 (발받침 포함)",cat:"의자",brand:"시디즈",type:"성장형 의자",w:null,p:189000,r:4.81,rv:22000,s:"1순위",d:"국민 초등 의자. 키 110~160cm 4단계 그로잉, 고정형 중심봉(집중력), 커버 교체 가능, 5년 보증. 코스트코 159,900원",img:"https://kr.sidiz.com/cdn/shop/files/thum_ringo_SJC2_A442BW_00_f76b89d3-304f-4353-a5a6-c47d15966900.jpg",u:"https://kr.sidiz.com/products/ringo-gen2"},
{n:"시디즈 트레보",cat:"의자",brand:"시디즈",type:"성장형 의자",w:null,p:129000,r:null,rv:null,s:"후보",d:"링고 하위 라인. 예산 절약형",img:"https://kr.sidiz.com/cdn/shop/files/thum_TREVO_WW_00.jpg",u:"https://kr.sidiz.com/blogs/special-offers/forkids"},
{n:"시디즈 아이블",cat:"의자",brand:"시디즈",type:"성장형 의자",w:null,p:179000,r:null,rv:null,s:"보류",d:"중·고등까지 커버하는 성장형 (링고 다음 단계)",img:"https://kr.sidiz.com/cdn/shop/files/thum_ible_TNB501FE_451M_00_268446e8-bf47-4026-bc32-218d7088b200.jpg",u:"https://kr.sidiz.com/blogs/special-offers/forkids"},
{n:"이케아 군리크 GUNRIK",cat:"의자",brand:"이케아",type:"성장형 의자",w:null,p:199000,r:3.7,rv:25,s:"후보",d:"등받이·시트·높이 독립 조절, 20kg 이상 착석 시 바퀴 자동 고정. 링고 대비 평점 낮은 편",img:"https://www.ikea.com/kr/ko/images/products/gunrik-childrens-desk-chair-turquoise__1115635_pe872174_s5.jpg",u:"https://www.ikea.com/kr/ko/cat/childrens-desk-chairs-24715/"}
];

const BUDGET_SCENARIOS = [
  {name:"합리형 ⭐ 추천", range:"40~47만", reco:true, desc:"로이 단독책상(또는 이케아 베릴레르카) + 시디즈 링고 2세대. 낮은 책장 분리 배치와 조합 시 개방감까지."},
  {name:"표준형", range:"약 79만", reco:false, desc:"일룸 링키플러스 4단 세트 1200 + 시디즈 링고 2세대. 수납까지 한 번에 해결."},
  {name:"풀옵션형", range:"100만+", reco:false, desc:"링키플러스 스마트데스크(각도조절) 세트 + 링고 + 조명. 자세 교정 기능 최우선일 때."}
];
