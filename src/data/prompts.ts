export interface Prompt {
  id: string;
  category: string;
  title: string;
  titleEn: string;
  content: string;
  role: string;
  type: string;
}

export const CATEGORIES = [
  { id: 'all', label: '전체', labelEn: 'All' },
  { id: 'cat-1', label: '보고서/기획서', labelEn: 'Report/Planning' },
  { id: 'cat-2', label: '마케팅/콘텐츠', labelEn: 'Marketing/Content' },
  { id: 'cat-3', label: '교육/강의자료', labelEn: 'Education/Lecture' },
  { id: 'cat-4', label: 'HR/인사', labelEn: 'HR/People' },
  { id: 'cat-5', label: '제안서/영업', labelEn: 'Proposal/Sales' },
  { id: 'cat-6', label: '분석/데이터', labelEn: 'Analysis/Data' },
  { id: 'cat-7', label: '법무/계약', labelEn: 'Legal/Contract' },
  { id: 'cat-8', label: 'IT/개발', labelEn: 'IT/Dev' },
  { id: 'cat-9', label: '전략/경영', labelEn: 'Strategy/Mgmt' },
  { id: 'cat-10', label: '공공/행정', labelEn: 'Public/Admin' },
];

export const PROMPTS: Prompt[] = [
  // 1. 보고서/기획서
  {
    id: "#001",
    category: "cat-1",
    title: "원페이지 기획서 작성",
    titleEn: "One-Page Proposal",
    content: "[신규 서비스 기획]에 대한 아이데이션 회의록 내용을 바탕으로, 경영진 보고용 '원페이지 기획서(One-Page Proposal)' 초안을 작성해주세요. 핵심 문제 정의, 해결 방안, 기대 효과, 소요 예산 항목을 포함하여 개조식으로 명료하게 정리해주세요.",
    role: "기획자",
    type: "구조화"
  },
  {
    id: "#002",
    category: "cat-1",
    title: "보고서 요약 브리핑",
    titleEn: "Report Summary Briefing",
    content: "첨부된 [실적 보고서] 내용을 요약하여, 핵심 성과 지표(KPI) 달성 현황과 주요 이슈사항만 파악할 수 있도록 3분 브리핑용 스크립트로 변환해주세요.",
    role: "임원",
    type: "요약"
  },
  {
    id: "#003",
    category: "cat-1",
    title: "TF 운영 계획서",
    titleEn: "TF Operation Plan",
    content: "[ESG 경영 도입]을 위한 태스크포스(TF) 운영 계획서를 작성해주세요. 추진 배경, TF 조직 구성안(R&R 포함), 단계별 마일스톤, 예상 리스크를 포함해주세요.",
    role: "기획자",
    type: "문서생성"
  },
  // 2. 마케팅/콘텐츠
  {
    id: "#011",
    category: "cat-2",
    title: "SNS 카드뉴스 기획",
    titleEn: "SNS Card News Planning",
    content: "[2030 직장인]을 타겟으로 한 [건강기능식품] 인스타그램 카드뉴스 5장 분량의 기획안을 작성해주세요. 각 장별 들어갈 카피와 추천 이미지 컨셉을 포함해주세요.",
    role: "마케터",
    type: "문서생성"
  },
  {
    id: "#012",
    category: "cat-2",
    title: "SEO 블로그 포스팅",
    titleEn: "SEO Blog Posting",
    content: "[SaaS 협업 툴]의 신기능 출시를 알리는 블로그 포스팅 초안을 작성해주세요. '업무 효율', '비대면 협업' 키워드를 포함하고 '문제제기-해결책-기능소개-CTA' 구조로 작성해주세요.",
    role: "콘텐츠작가",
    type: "문서생성"
  },
  {
    id: "#013",
    category: "cat-2",
    title: "광고 카피 베리에이션",
    titleEn: "Ad Copy Variation",
    content: "다음 [광고 카피]를 분석하고, 클릭률(CTR)을 높일 수 있도록 인간의 심리적 트리거를 자극하는 버전으로 각각 3개씩 변형(Variation)해주세요.",
    role: "마케터",
    type: "개선"
  },
  // 3. 교육
  {
    id: "#021",
    category: "cat-3",
    title: "교육 워크숍 커리큘럼",
    titleEn: "Workshop Curriculum",
    content: "[신입사원 비즈니스 매너] 교육을 위한 4시간짜리 워크숍 커리큘럼을 짜주세요. 시간대별 모듈, 주요 학습 내용, 아이스브레이킹 게임을 포함해주세요.",
    role: "강사",
    type: "구조화"
  },
  {
    id: "#022",
    category: "cat-3",
    title: "강의용 PPT 대본",
    titleEn: "Lecture PPT Script",
    content: "[생성형 AI 활용법] 강의의 PPT 슬라이드 구성을 위한 대본을 작성해주세요. 각 슬라이드의 제목, 본문 핵심 내용, 시각 자료 설명을 포함해주세요.",
    role: "강사",
    type: "문서생성"
  },
  // 4. HR
  {
    id: "#031",
    category: "cat-4",
    title: "채용 공고(JD) 작성",
    titleEn: "Job Description",
    content: "[시니어 개발자] 채용 공고를 작성해주세요. 기술 스택 나열보다는 우리 회사의 개발 문화와 성장 기회를 어필하는 채용 브랜딩 관점에서 작성해주세요.",
    role: "HR담당자",
    type: "문서생성"
  },
  {
    id: "#032",
    category: "cat-4",
    title: "구조화된 면접 질문지",
    titleEn: "Structured Interview",
    content: "지원자의 '문제 해결 능력'과 '협업 태도'를 검증할 수 있는 행동 사건 면접(BEI) 질문 5개와 평가 기준을 표로 만들어주세요.",
    role: "HR담당자",
    type: "구조화"
  },
  // 5. 제안서/영업
  {
    id: "#041",
    category: "cat-5",
    title: "고객사 콜드 메일",
    titleEn: "Sales Cold Email",
    content: "잠재 고객사 담당자에게 보낼 콜드 메일 초안을 작성해주세요. 우리 솔루션이 그들의 '물류 비용 절감' 문제를 어떻게 해결해줄 수 있는지 짧고 강렬하게 제안해주세요.",
    role: "영업",
    type: "문서생성"
  },
  {
    id: "#042",
    category: "cat-5",
    title: "입찰 제안서 스토리라인",
    titleEn: "Proposal Storyline",
    content: "[공공기관 입찰 제안서] 작성을 위한 전략 스토리라인을 짜주세요. 요구사항인 '안정성'을 강조하기 위한 목차 구성과 핵심 메시지를 정리해주세요.",
    role: "영업",
    type: "구조화"
  },
  // 6. 분석
  {
    id: "#051",
    category: "cat-6",
    title: "Python 데이터 분석",
    titleEn: "Python Data Analysis",
    content: "[매출 데이터]를 분석하기 위한 Python Pandas 코드를 생성해주세요. 월별 매출 추이 시각화와 전월 대비 성장률 계산 코드를 포함해주세요.",
    role: "데이터분석가",
    type: "분석"
  },
  {
    id: "#052",
    category: "cat-6",
    title: "고객 만족도 보고서 시사점",
    titleEn: "CS Report Insight",
    content: "설문조사 결과 데이터를 바탕으로 보고서의 '시사점 및 제언' 파트를 작성해주세요. 핵심 불만 사항에 대한 개선 방향을 논리적으로 서술해주세요.",
    role: "기획자",
    type: "문서생성"
  },
  // 7. 법무
  {
    id: "#061",
    category: "cat-7",
    title: "비밀유지계약서(NDA)",
    titleEn: "NDA Draft",
    content: "[비밀유지계약서(NDA)] 표준 양식을 작성해주세요. 정의, 비밀정보의 범위, 의무 기간, 위반 시 손해배상 조항을 포함하여 꼼꼼하게 만들어주세요.",
    role: "법무",
    type: "문서생성"
  },
  {
    id: "#062",
    category: "cat-7",
    title: "계약서 독소조항 검토",
    titleEn: "Legal Clause Review",
    content: "상대방이 보내온 [용역 계약서] 초안입니다. 우리 회사 입장에서 불리할 수 있는 독소 조항을 검토하고, 수정 제안 문구를 작성해주세요.",
    role: "법무",
    type: "분석"
  },
  // 8. IT
  {
    id: "#071",
    category: "cat-8",
    title: "API 문서화",
    titleEn: "API Documentation",
    content: "작성한 코드에 대한 API 문서 설명을 작성해주세요. 각 엔드포인트의 기능, 요청 파라미터, 응답 예시를 포함하여 상세히 기술해주세요.",
    role: "개발자",
    type: "문서생성"
  },
  {
    id: "#072",
    category: "cat-8",
    title: "요구사항 정의서(PRD)",
    titleEn: "PRD Template",
    content: "[신규 서비스] 개발 요구사항 정의서(PRD) 템플릿을 만들어주세요. 배경, 유저 스토리, 기능 명세, 비기능 요구사항을 포함해주세요.",
    role: "PM",
    type: "구조화"
  },
  // 9. 전략
  {
    id: "#081",
    category: "cat-9",
    title: "CEO 신년사",
    titleEn: "CEO New Year Message",
    content: "신년사를 작성해주세요. 위기 극복에 대한 감사, 올해의 핵심 경영 키워드('도약', '혁신'), 직원들을 향한 격려를 담은 연설문을 만들어주세요.",
    role: "임원",
    type: "문서생성"
  },
  {
    id: "#082",
    category: "cat-9",
    title: "중장기 전략 로드맵",
    titleEn: "Long-term Roadmap",
    content: "[경쟁 심화 시장]에서 살아남기 위한 3년 전략 로드맵을 OGSM 프레임워크로 작성해주세요. 연도별 핵심 과제를 정리해주세요.",
    role: "전략기획",
    type: "구조화"
  },
  // 10. 공공
  {
    id: "#091",
    category: "cat-10",
    title: "정부 지원 사업 신청서",
    titleEn: "Government Support App",
    content: "[지역 청년 창업 지원 사업] 공모 신청서 초안을 작성해주세요. 사업의 필요성, 추진 목표, 세부 추진 계획을 행정 양식에 맞게 작성해주세요.",
    role: "행정직",
    type: "문서생성"
  },
  {
    id: "#092",
    category: "cat-10",
    title: "정책 안내 업무 메모",
    titleEn: "Policy Memo",
    content: "[정부 정책] 원문을 읽고, 담당자가 빠르게 파악해야 할 핵심 내용(적용 대상, 지원 내용)만 뽑아 업무 메모로 정리해주세요.",
    role: "행정직",
    type: "요약"
  }
];
