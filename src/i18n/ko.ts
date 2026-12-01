import type {I18n} from "./types";
import en from "./en";

const [octo, landing, bron, bot] = en.projects;

const ko: I18n = {
  meta: {
    title: "Bekzod Turgunov — Octopos 공동창업자·COO",
    description:
      "우즈베키스탄과 한국의 식당·카페·매장을 위한 POS·비즈니스 시스템 Octopos의 공동창업자이자 COO. 나망간 거주.",
  },
  nav: {work: "작업", experience: "경력", about: "소개", contact: "연락처", resume: "이력서 (PDF)"},
  intro: {
    name: "Bekzod Turgunov",
    role: "Octopos 공동창업자·COO",
    location: "우즈베키스탄 나망간",
    lede:
      "식당, 카페, 매장을 위한 POS·비즈니스 시스템 Octopos를 공동 창업했습니다. 영업과 고객 성공을 이끌고 있으며, 지금까지 모든 Octopos 고객을 직접 계약하고 설치했습니다. 회사 웹사이트와 프론트엔드 일부도 만듭니다.",
    availability: "현재 Octopos에서 정규직으로 일하고 있습니다.",
  },
  sections: {
    work: "주요 작업",
    experience: "경력",
    education: "학력",
    skills: "기술",
    languages: "언어",
    about: "소개",
    contact: "연락처",
  },
  projects: [
    {
      ...octo,
      summary: "식당·카페·매장을 위한 8개의 연결된 앱: POS, 주방 화면, QR 메뉴, 온라인 스토어, 배달, 사장님 대시보드.",
      role: "공동창업자·COO",
      context:
        "Octopos는 종이 주문서와 현금함으로 운영되던 한 가족 카페에서 시작했습니다. 마감 때 그날 실제로 얼마를 벌었는지 아무도 알 수 없었습니다. 공동창업자 아바즈벡이 그 카페를 위해 첫 버전을 만들었고, 다른 사장님들이 보고 요청했습니다. 지금 Octopos는 하나의 실시간 시스템을 공유하는 8개의 앱이며, 인터넷이 끊겨도 매장은 계속 판매할 수 있습니다.",
      did: [
        "모든 Octopos 고객을 직접 계약·설치·온보딩했고, 팀과 함께 고객 지원을 맡고 있습니다.",
        "일상 운영과, 새 사장님이 들어오는 무료 체험·데모 신청 흐름을 맡고 있습니다.",
        "octopos.uz 웹사이트와 우즈베크어·러시아어·영어·한국어·터키어 번역을 만들었습니다.",
        "앱을 이끄는 CTO와 함께 대시보드 프론트엔드를 작업하고 POS의 상태 버그를 고쳤습니다.",
        "President Tech Award 2026 결선에서 Octopos를 발표했습니다.",
      ],
      outcome: "2026년 11월 기준, 우즈베키스탄과 한국의 21개 사업장에서 18만 5천 건 이상의 주문과 약 190만 달러의 매출이 Octopos를 거쳤습니다.",
      figures: [
        {...octo.figures[0], caption: "POS 단말: 영업 중 사용하는 메뉴 화면."},
        {...octo.figures[1], caption: "결제: 거스름돈, 계산서 나누기, 카드 부분 결제."},
        {...octo.figures[2], caption: "테이블별 상태와 담당 직원이 보이는 배치도."},
        {...octo.figures[3], caption: "주방 디스플레이: 조리 시간 순 주문."},
        {...octo.figures[4], caption: "대시보드: 매출과 사업 현황."},
        {...octo.figures[5], caption: "재고: 재고 수준과 공급업체 송장."},
      ],
    },
    {
      ...landing,
      name: "Octopos 웹사이트",
      summary: "무료 체험 가입과 데모 신청이 있는 제품 공식 사이트.",
      role: "프론트엔드 개발자",
      context:
        "이전 사이트는 긴 글로 제품을 설명했고 데모 신청이 눈에 잘 띄지 않았습니다. 식당 사장님을 무료 체험이나 데모로 이끄는, 명확하고 빠른 사이트가 목표였습니다.",
      did: [
        "시니어 디자이너의 시안을 바탕으로 Astro와 Tailwind CSS로 제작해 클라이언트 JavaScript를 거의 쓰지 않았습니다.",
        "POS, 주방 디스플레이, 대시보드가 함께 동작하는 모습을 보여 주는 인터랙티브 미리보기를 만들었습니다.",
        "무료 체험 가입과 데모 신청 양식을 만들었습니다.",
        "SEO 구조, 메타데이터, 번역을 설정하고 이미지와 로딩 속도를 개선했습니다.",
      ],
      outcome: "octopos.uz에서 운영 중입니다.",
      figures: [
        {...landing.figures[0], caption: "이전: 긴 글과 찾기 어려운 가입."},
        {...landing.figures[1], caption: "이후: 제품을 먼저 보여 주고 체험으로 바로 이어지는 흐름."},
      ],
    },
    {
      ...bron,
      summary: "우즈베키스탄의 운동장, 카페, 행사장 예약 마켓플레이스.",
      role: "개인 프로젝트 — 디자인·개발",
      context:
        "우즈베키스탄에서 운동장이나 테이블을 예약하려면 보통 인스타그램에서 전화번호를 찾고 텔레그램 답장을 기다려야 합니다. BronUz는 장소, 빈 시간, 예약을 한곳에 모읍니다.",
      did: [
        "한 앱에 세 가지 역할: 예약하는 고객, 관리하는 장소 운영자, 장소를 승인하는 관리자.",
        "행 수준 보안으로 보호되는 13개 테이블의 Supabase 백엔드, 민감한 관리자 작업은 데이터베이스 함수로 처리.",
        "지도와 필터 상태를 URL에 담아 검색 결과를 링크로 공유할 수 있습니다.",
        "예약 캘린더, 시간대 설정, 매출 차트가 있는 운영자 대시보드.",
        "새 예약 텔레그램 알림과 전날 리마인더, 웹 앱으로 설치 가능.",
      ],
      outcome: "bronuz.vercel.app에서 데모를 사용할 수 있습니다.",
      figures: [
        {...bron.figures[0], caption: "검색: 지도, 카테고리, URL에 저장되는 필터."},
        {...bron.figures[1], caption: "빈 시간대가 보이는 장소 페이지."},
        {...bron.figures[2], caption: "운영자 대시보드: 예약과 매출."},
        {...bron.figures[3], caption: "장소 승인을 위한 관리자 패널."},
      ],
    },
    {
      ...bot,
      name: "개인 비서 봇",
      summary: "영어, 러시아어, 우즈베크어로 일상적인 메시지에 답하는 텔레그램 비서.",
      role: "개인 프로젝트 — 백엔드",
      context:
        "가격과 일정에 관한 비슷한 질문이 세 가지 언어로 시간에 상관없이 들어왔습니다. 제가 답하듯이 답하고, 중요한 건 저에게 넘겨주는 비서가 필요했습니다.",
      did: [
        "대화 상태, 사용자 프로필, 장기 기억을 Cloudflare KV에 저장합니다.",
        "한 모델이 사용 한도에 걸리면 다른 언어 모델로 자동 전환합니다.",
        "무거운 라이브러리 없이 영어, 러시아어, 우즈베크어를 감지합니다.",
        "긴급한 문제나 개별 가격 문의는 봇이 답하지 않고 저에게 알립니다.",
        "일상 언어로 설정하는 리마인더, 아침 요약, 최신 정보 웹 검색.",
        "로그 확인과 모델 변경을 위한 비밀번호 보호 관리 페이지.",
      ],
      outcome: "Cloudflare와 모델 제공사의 무료 요금제로 운영됩니다. @itsbek_bot에서 사용해 보세요.",
    },
  ],
  jobs: [
    {
      period: "– 2027",
      company: "Octopos (구 KDSX)",
      role: "공동창업자·COO",
      text:
        "우즈베키스탄과 한국의 식당·카페·매장이 쓰는 POS·비즈니스 플랫폼의 영업, 온보딩, 고객 성공을 맡고 있습니다. 회사 웹사이트와 프론트엔드 작업도 합니다.",
    },
    {
      period: "2026년 3월 — 5월",
      company: "Darwin Intelligence",
      role: "프론트엔드 개발자",
      text: "Real GPT, Real STT 등 기업용 AI 제품의 인터페이스: 구조화된 모델 응답 표시, 기술 SEO, 시맨틱 HTML.",
    },
    {
      period: "2022년 4월 — 2023년 2월",
      company: "Sitelabs",
      role: "고객 관리 매니저",
      text: "해외 고객과 개발팀 사이의 소통을 맡았습니다.",
    },
  ],
  education: [
    {
      period: "2026",
      school: "세종대학교, 서울",
      detail:
        "학사: 호텔관광경영학, 그리고 두 번째 학위로 정보보호 (2027년까지). C, 고급 C, 어셈블리 과목 이수.",
    },
    {
      period: "2018",
      school: "교통·정보기술 전문대학",
      detail: "컴퓨터·소프트웨어 공학 기술자.",
    },
  ],
  skills: [
    {group: "프론트엔드", items: en.skills[0].items},
    {group: "백엔드", items: en.skills[1].items},
    {group: "기타", items: "Figma, Git, SEO, 정보보호, C, 어셈블리"},
  ],
  languages: [
    {name: "우즈베크어", level: "모국어"},
    {name: "영어", level: "고급 (C1)"},
    {name: "러시아어", level: "초급 (A2)"},
    {name: "한국어", level: "기초 (A1)"},
  ],
  about: [
    "Octopos에서 저는 사장님들과 제품 사이에 있습니다. 제품을 판매하고, 매장에 설치하고, 고객에게 필요한 것을 팀에 전달합니다. 코드도 씁니다. 주로 TypeScript와 React로 프론트엔드를 하며, 덕분에 사장님의 문제를 우리가 만들 수 있는 것으로 바꾸기가 쉽습니다.",
    "서울 세종대학교에서 호텔관광을 공부했고, 지금은 같은 학교에서 정보보호 두 번째 학위를 마무리하고 있습니다.",
    "우즈베키스탄 나망간에서 살며 일하고 있습니다.",
  ],
  contact: {
    text: "이메일로 연락 주시는 것이 가장 좋습니다. 보통 하루 안에 답장합니다.",
    email: "이메일",
    telegram: "텔레그램",
    github: "GitHub",
    phone: "전화",
    resume: "이력서",
  },
  caseStudy: {
    back: "모든 작업",
    role: "역할",
    period: "연도",
    stack: "기술",
    link: "링크",
    context: "배경",
    did: "한 일",
    outcome: "결과",
    figure: "그림",
    next: "다음",
  },
  footer: "Bekzod Turgunov",
};

export default ko;
