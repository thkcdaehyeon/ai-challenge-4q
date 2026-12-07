/*
  발표 자료에 들어가는 숫자와 문구입니다.
  이 파일만 고치면 index.html(발표 자료)과 team.html(팀 공유 페이지)에 함께 반영됩니다.

  고치는 법
  - 아직 재지 못한 값은 null 로 둡니다. null 인 자리는 슬라이드에 "측정 예정" 또는 "확인 예정"으로 표시됩니다.
  - 숫자는 따옴표 없이 적습니다.      예) value: 4.5
  - 글자는 따옴표 안에 적습니다.      예) dept: "IT센터"
  - 저장한 뒤 브라우저를 새로고침하면 바로 보입니다.
  - 무엇이 비어 있는지는 발표 자료 아래쪽의 [발표 전 점검] 버튼이나 team.html 에서 볼 수 있습니다.
*/
window.DECK = {
  project: {
    event: "2026년 4분기 실무혁신 AI 챌린지 Re:Work",
    name: "사내 업무 앱 플랫폼 구축 및 현업 주도 업무 개선", // Project Plan에 등록한 프로젝트명과 맞춰 주세요
    date: "2026. 12. 16.",
    measurePeriod: null, // 전·후 시간을 잰 기간.  예) "12/8~12/11"
  },

  // 사내 앱 플랫폼(ToolJet 오픈소스 커스텀 + AWS 배포 + CloudWatch Agent 모니터링) 스펙
  platform: {
    brand: "THKC Tools",
    ossBase: "ToolJet CE (v4.0.2-beta · AGPL-3.0) 자체 커스텀",
    compute: "AWS EC2 t3.small (2 vCPU · 2 GiB) + EBS gp3 50 GiB (시범 운영 사양)",
    network: "CloudFront HTTPS 전용 인입 (EC2 직접 IP·SSH 차단) + S3 퍼블릭 차단",
    dataSources: "다양한 연동 커넥터 중 내장 DB · Amazon S3 · gpt-6.2-sol API 연결 제공",
    aiControl: "현업 MCP OAuth 제작 연결 지원",
    monitoring: "CloudWatch Agent(메모리·Swap·디스크 사용률) 실시간 수집 기반 적정 스펙 산정",
    awsDailyUsd: 0.91,     // Cost Explorer 11/26~12/06 일평균 실측 ($0.9116/일)
    awsMonthlyUsd: 27.4,   // 30일 환산 실측 ($27.35/월)
    awsMonthlyKrw: 39000,  // 환율 반영 월 약 3.9만 원 (EC2·EBS·IPv4·CloudFront·S3 합산)
  },

  // 외부 검증 사례 (Social Proof: Toss 공식 ToolJet 도입 사례 https://tooljet.com/case-study/toss)
  socialProof: {
    company: "Toss (비바리퍼블리카)",
    sourceUrl: "https://tooljet.com/case-study/toss",
    headline: "토스 역시 동일한 오픈소스 플랫폼(ToolJet)으로 사내 업무 도구를 전사 확장했습니다",
    metrics: [
      { value: "300+", unit: "개", label: "제작된 사내 업무 앱", note: "100개 이상 상시 실무 운영 중" },
      { value: "6", unit: "개 부서", label: "자율 도입·확산", note: "중앙 프론트엔드 개발 대기 병목 해소" },
      { value: "10", unit: "명분", label: "프론트엔드 개발 공수 절감", note: "핵심 제품 개발팀은 본업에 집중" },
      { value: "3", unit: "년+", label: "장기 정착 및 검증", note: "Retool 등 고가 상용 SaaS 비용 부담 해소" },
    ],
  },

  // 구성원. 순서를 바꾸지 마세요(0 김해인, 1 박채연, 2 김대현).
  team: [
    {
      name: "김해인",
      dept: "서비스/CRM운영팀",
      part: "서비스·CRM 실무 앱 제작",
      did: [
        "서비스/CRM 업무 챗봇 직접 제작·개선",
        "기준자료 6종(4,012행) 구조화 및 답변 규칙 설계",
        "부서 실무 적용 및 원본 대조 정확도 검증",
      ],
    },
    {
      name: "박채연",
      dept: "복지용구운영팀",
      part: "구매·전사 협업 앱 제작",
      did: [
        "구매 발주·입고·재고 관리 앱 직접 제작",
        "전사 업무 요청·협업 관리 앱(8개 화면) 직접 제작",
        "588개 품목 발주 판정 로직 수립 및 부서 적용",
      ],
    },
    {
      name: "김대현",
      dept: "앱개발팀",
      part: "앱 플랫폼 커스텀·AWS·데이터소스 연결",
      did: [
        "ToolJet 사내 맞춤 커스텀 및 AWS 배포·CloudWatch 모니터링 구축",
        "S3 · gpt-6.2-sol API 데이터 소스 연결 및 MCP OAuth 제작 환경 제공",
        "현업 앱 제작 지원",
      ],
    },
  ],

  /*
    현업이 만든 세 가지 업무 앱.
    stage  적용 수준: 0 아이디어 · 1 Prototype · 2 사용가능 · 3 적용중
    timing 적용 시기: 0 즉시 · 1 단기 보완 · 2 추가 개발 · 3 중장기
    before / after  일 한 건(또는 1회)에 드는 시간. unit 은 "초" "분" "시간" 중 하나.
    perMonth        한 달에 그 일이 몇 건(회) 있는지(팀 전체).
    sample          전·후를 잴 때 쓴 실제 표본 수.
  */
  tools: {
    // 사례 1: 서비스/CRM 문의 응대
    crm: {
      domain: "서비스/CRM 문의 응대",
      name: "서비스/CRM 업무 챗봇",
      poolRef: "과제 Pool 05 · 09",
      owner: 0,
      stage: 2,
      timing: 0,
      problem: "반품비·AS 주소·단가·바코드 이력이 자료 6종(4,012행)과 대화방에 흩어져 문의마다 파일을 다시 뒤져야 함",
      metric: "문의 1건의 답을 확인하는 시간",
      before: { value: null, unit: "분" },
      after: { value: null, unit: "초" },
      perMonth: null,
      sample: null,
      users: null,   // 실제로 쓴 사람 수
      uses: null,    // 누적 질문 수
      checked: null, // 정확도를 확인한 질문 수
      correct: null, // 그중 답이 정확했던 수
      sources: 6,    // 연결한 자료 종류 (12/7 확인)
      rows: 4012,    // 자료 행 수 (12/7 확인)
    },
    // 사례 2: 복지용구 발주·재고 운영
    purchase: {
      domain: "복지용구 발주·재고 운영",
      name: "구매 발주·입고·재고 관리",
      poolRef: "과제 Pool 13 · 15",
      owner: 1,
      stage: 2,
      timing: 0,
      problem: "588개 품목의 출고량·납기·최소주문수량·안전재고를 담당자가 엑셀로 일일이 계산해 발주하고 입고 일정을 따로 관리함",
      metric: "발주 검토 1회에 드는 시간",
      before: { value: null, unit: "분" },
      after: { value: null, unit: "분" },
      perMonth: null,
      sample: null,
      items: 588,        // 발주를 판단하는 품목 수 (12/7 확인)
      flagged: 88,       // 발주가 필요하다고 판정된 품목 수 (12/7 확인)
      stockDate: "12/3", // 위 숫자의 재고 기준일
      orders: null,      // 앱으로 등록한 실제 발주 건수
    },
    // 사례 3: 부서 간 요청·지식 자산화
    collab: {
      domain: "부서 간 요청·지식 관리",
      name: "전사 업무 요청·협업 관리",
      poolRef: "과제 Pool 09 · 10",
      owner: 1,
      stage: 2,
      timing: 0,
      problem: "부서 간 요청이 전화·메신저에 흩어져 진행 상황 파악과 지연 관리가 어렵고, 처리 결과가 지식으로 남지 않음",
      metric: "요청 1건의 진행 상황을 확인하는 시간",
      before: { value: null, unit: "분" },
      after: { value: null, unit: "초" },
      perMonth: null,
      sample: null,
      requests: null,  // 앱에 등록된 실제 요청 수
      depts: null,     // 참여 부서 수
      knowledge: null, // 승인해서 등록한 지식 수
      firstReply: { value: null, unit: "시간" }, // 요청부터 첫 응답까지 평균
    },
  },

  // 정량 시간 외 기대 효과
  expected: [
    "납기 대비 소진일을 미리 계산해 품절 위험을 사전에 차단합니다",
    "반복 문의와 처리 이력이 승인된 지식으로 쌓여 재문의가 줄어듭니다",
    "담당자가 바뀌어도 발주 판정 기준과 부서 간 협업 기록이 플랫폼에 남습니다",
  ],

  // 마무리 슬라이드 다음 단계
  next: [
    "사내 업무 앱 플랫폼을 AWS에 배포하고 CloudWatch 실측 부하를 수집합니다",
    "부서별 워크스페이스 분리·빌더 권한 차등 부여 및 읽기 전용 DB View, Slack 등 데이터 소스 연동을 확대합니다",
    "현업이 완성한 화면을 기반으로 IT센터는 전용 API와 데이터 권한 통제만 지원하는 협업 모델을 정착시킵니다",
  ],

  // 우려 사항 슬라이드에 반영되는 비용·라이선스 항목
  cost: {
    aiMonthly: null,         // 월 AI API(gpt-6.2-sol) 사용료(원). 예) 30000 (AWS 서버 월 약 39,000원과 합산 표시)
  },
  license: {
    note: "ToolJet CE(AGPL-3.0) — 외부 공개 SaaS가 아닌 사내 임직원 전용 내부 사용 시 소스 공개 의무 없음",
  },

  // 발표 전 확인. 확인했으면 true 로 바꿔 주세요. 점검 목록에서 사라집니다.
  confirm: {
    projectName: false, // 프로젝트명이 Project Plan과 같은가
    team: false,        // 구성원별 기여 내용이 Project Plan의 R&R과 맞는가
    screenshots: false, // 화면 캡처를 실사용 화면으로 바꿨는가
    claims: false,      // 사례 슬라이드의 문장이 실제 동작과 맞는가 (예: 렛츠플라이 → Lets Fly)
    license: false,     // AGPL-3.0 사내 내부 사용 기준을 최종 확인했는가
  },
};
