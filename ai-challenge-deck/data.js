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
    measurePeriod: "12/8~12/14", // 전·후 시간을 잰 기간.  예) "12/8~12/11"
  },

  // 사내 앱 플랫폼(ToolJet 오픈소스 커스텀 + AWS 배포 + CloudWatch Agent 모니터링) 스펙
  platform: {
    brand: "THKC Tools",
    ossBase: "ToolJet CE (v4.0.2-beta · AGPL-3.0) 자체 커스텀",
    compute: "AWS EC2 t3.small (2 vCPU · 2 GiB) + EBS gp3 50 GiB (시범 운영 사양)",
    network: "CloudFront HTTPS 전용 인입 (EC2 직접 IP·SSH 차단) + S3 퍼블릭 차단",
    dataSources: "다양한 연동 커넥터 중 내장 DB · Amazon S3 · Claude Haiku 5.5 API · Qdrant 벡터 검색 연결 제공", // 12/15 출시 버전 기준 (임베딩은 OpenAI text-embedding-3-small)
    aiControl: "현업 MCP OAuth 제작 연결 지원",
    monitoring: "CloudWatch Agent(메모리·Swap·디스크 사용률) 실시간 수집 기반 적정 스펙 산정",
    awsDailyUsd: 0.91,     // Cost Explorer 11/26~12/06 일평균 실측 ($0.9116/일)
    awsMonthlyUsd: 27.4,   // 30일 환산 실측 ($27.35/월)
    awsMonthlyKrw: 39000,  // 환율 반영 월 약 3.9만 원 (EC2·EBS·IPv4·CloudFront·S3 합산)
    awsMtdUsd: 12.83,      // AWS 콘솔 홈 '이번 달' 12월 누적 비용 (12/15 확인 · 약 14일분 → 일평균 약 $0.92로 위 월 환산과 일치)
    awsMtdAsOf: "12/15",   // 위 누적 비용 확인일
    // 참고: 12/15 기준 AWS 크레딧 잔액 US$79.22 (저렴한 서버 비용으로 운영 가능함을 보여 주는 근거 수치)
    // CloudWatch 개요 화면 12/15 확인 (CWAgent 경보 2종: thkc-tooljet-mem-used-high · thkc-tooljet-disk-used-high, 기준 85%)
    stability: {
      checked: "12/15",     // 확인일
      period: "최근 1주",    // 그래프 조회 범위 (12/8~12/15)
      memPct: "40~70",      // 메모리 사용률 범위(%) — 순간 피크 약 70%
      diskPct: "77~79",     // 디스크 사용률 범위(%) — 12/12경 79% → 77%로 감소
      alarmPct: 85,         // 경보 기준(%)
      alarms: 2,            // 설정된 경보 수
      alarmsFiring: 0,      // 경보 상태인 경보 수 (2종 모두 정상)
    },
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
        "기준자료 6종(4,012행) 구조화 + 실무 업무 규칙 10종 학습",
        "신규입사자용 업무 가이드 이미지 제작",
        "원본 대조 정확도 검증 및 오답 교정",
      ],
    },
    {
      name: "박채연",
      dept: "복지용구운영팀",
      part: "전사 업무 요청·지식 앱 제작",
      did: [
        "전사 업무 요청·협업 관리 앱(6개 메뉴·10개 화면) 직접 제작",
        "AI 담당 부서 추천·지연 자동 집계 및 답변 지식 승인 구조 설계",
        "매뉴얼·엑셀(1,089행)·제조사 제품설명서 AI 판독 시범 검증",
      ],
    },
    {
      name: "김대현",
      dept: "앱개발팀",
      part: "앱 플랫폼 커스텀·AWS·데이터소스 연결",
      did: [
        "ToolJet 사내 맞춤 커스텀 및 AWS 배포·CloudWatch 모니터링 구축",
        "S3 · Claude API 데이터 소스 연결 및 MCP OAuth 제작 환경 제공",
        "현업 앱 제작 지원",
      ],
    },
  ],

  /*
    현업이 만든 두 가지 업무 앱.
    stage  적용 수준: 0 아이디어 · 1 Prototype · 2 사용가능 · 3 적용중
    timing 적용 시기: 0 즉시 · 1 단기 보완 · 2 추가 개발 · 3 중장기
    before / after  일 한 건(또는 1회)에 드는 시간. unit 은 "초" "분" "시간" 중 하나.
    perMonth        한 달에 그 일이 몇 건(회) 있는지(팀 전체).
    sample          전·후를 잴 때 쓴 실제 표본 수.
  */
  tools: {
    // 사례 1: 서비스/CRM 문의 응대 (12/15 출시 버전 v16 · Claude Haiku 5.5 · 사진 첨부 질문·답변 근거 열람·대화 저장)
    crm: {
      domain: "서비스/CRM 문의 응대",
      name: "서비스/CRM 업무 챗봇",
      poolRef: "과제 Pool 05 · 09",
      owner: 0,
      stage: 2,
      timing: 0,
      problem: "반품비·AS 주소·단가·바코드 이력이 자료 6종(4,012행)과 대화방에 흩어져 문의마다 파일을 다시 뒤져야 함",
      metric: "문의 1건의 답을 확인하는 시간",
      baLabel: "즉답",
      before: { value: 5, unit: "분" },
      after: { value: 30, unit: "초" },
      perMonth: 30,
      sample: null,
      users: 1,      // 실제로 쓴 사람 수
      uses: 20,      // 누적 질문 수
      accuracyPct: 99, // 원본 자료 대조 정확도(%)
      checked: null, // 정확도를 확인한 질문 수
      correct: null, // 그중 답이 정확했던 수
      sources: 6,    // 연결한 자료 종류 (12/7 확인)
      rows: 4012,    // 자료 행 수 (12/7 확인)
      rules: 10,     // 학습시킨 업무 규칙 종류 (반품 접수·맞교환·상품화·중복바코드 등, 12/16 기준)
      guides: 3,     // 업무 가이드 이미지 주제 (맞교환 주문서·상품화 부품 발주·중복 바코드, 12/16 기준)
    },
    // 사례 2: 부서 간 요청·지식 자산화 (12/15 출시 버전 v4 · Claude Haiku 5.5 · 실측 건수는 박채연 2026-12-10 실제 앱 확인 기준)
    collab: {
      domain: "부서 간 요청·지식 관리",
      name: "전사 업무 요청·협업 관리",
      poolRef: "과제 Pool 09 · 10",
      owner: 1,
      stage: 2,          // v4 출시 · 시범 운영 확인 완료 (사용가능)
      timing: 0,         // 핵심 기능 구현 완료 (즉시 적용 · 알림/SSO 등은 확장 보완)
      problem: "부서 간 요청이 메신저·전화·이메일에 흩어져 진행 상황과 지연을 매번 다시 물어야 하고, 답변과 제조사별 설명서가 개인에게만 남아 반복 문의가 이어짐",
      metric: "반복 문의 1건 해결 시간 (예상치)",
      isEstimate: true,  // 시간·절감 수치는 전사 적용 시나리오 예상치임 (운영 3개월 후 실데이터 재산정)
      baNote: "반복 문의 예상치 · 제품 정보 10분→2분",
      before: { value: 20, unit: "분" },       // 반복 문의 1건 해결: 담당자 문의 20분 (예상치)
      after: { value: 3, unit: "분" },         // 반복 문의 1건 해결: 지식 검색 3분 (예상치)
      productBefore: { value: 10, unit: "분" }, // 제품 정보 1건 확인: 설명서 찾아 열기 10분 (예상치)
      productAfter: { value: 2, unit: "분" },   // 제품 정보 1건 확인: 제품 질문 2분 (예상치)
      statusAskCutPct: 60,                     // “언제 돼요?” 진행 확인 문의 감소율 60% (예상치)
      perMonth: 250,                           // 중간 시나리오 월간 업무 요청 건수 (반복 문의 30%)
      productPerMonth: 100,                    // 중간 시나리오 월간 제품 문의 건수
      savedMonthlyHours: 28.6,                 // 중간 시나리오 월 절감 시간 (1,718분 ≈ 28.6시간/월)
      savedYearlyHours: 344,                   // 중간 시나리오 연 절감 시간 (344시간/년 · 1인 근무일 약 43일)
      savedRangeYearly: "130~896",             // 보수적 130시간/년 ~ 낙관적 896시간/년
      verifiedDate: "12/10",                   // 실제 앱 확인일 (2026-12-10 시범 운영 실측)
      menus: 6,                                // v4 왼쪽 메뉴 6개 (업무 현황·내 업무·통합 검색·요청 작성·제품 정보·데이터·설정)
      screens: 10,                             // v4 화면 10개 (메뉴 6 + 부서별 업무 현황·업무 이력 조회·매뉴얼·FAQ 관리·지식 검토)
      depts: 7,                                // 업무 현황 부서별 현황 등록 부서 수 (SCM·인프라·CX·물류·디자인·IT·경영지원)
      requests: 4,                             // 12/10 시범 운영 실측 업무 요청 4건
      requestsDone: 3,                         // 완료 3건
      requestsDelayed: 1,                      // 지연 1건
      manuals: 1,                              // 등록 매뉴얼 1건
      excels: 3,                               // 승인 엑셀 3개
      excelRows: 1089,                         // 승인 엑셀 행 수 (1,089행)
      productsTotal: 9,                        // 등록 제품 자료 9개
      productsApproved: 1,                     // 승인 완료 제품 1개 (안심동행 401)
      knowledge: 5,                            // 승인 완료 지식·자료 합계 (매뉴얼 1 + 승인 엑셀 3 + 승인 제품 1)
    },
  },

  // 정량 시간 외 기대 효과
  expected: [
    "자료에 근거가 있을 때만 답해 문의 응대 오류와 부서 간 재문의를 함께 줄입니다",
    "승인된 답변·매뉴얼과 AI가 판독한 제조사 설명서가 사내 지식으로 축적됩니다",
    "희망일 경과 지연 건이 자동 집계되어 누락을 막고, 인수인계 시 업무 이력이 그대로 남습니다",
  ],

  // 마무리 슬라이드 다음 단계
  next: [
    "사내 업무 앱 플랫폼을 AWS에 배포하고 CloudWatch 실측 부하를 수집합니다",
    "부서별 워크스페이스 분리·빌더 권한 차등 부여 및 읽기 전용 DB View, Slack 등 데이터 소스 연동을 확대합니다",
    "현업이 완성한 화면을 기반으로 IT센터는 전용 API와 데이터 권한 통제만 지원하는 협업 모델을 정착시킵니다",
  ],

  // 우려 사항·플랫폼 슬라이드에 반영되는 AI API 실측 사용량·비용 및 라이선스 항목
  // 12/15 확인: OpenAI Platform 사용액 실측 + Claude Console 토큰 실측을 합산했습니다. Claude 금액은 Console 청구액이 아니라 토큰 × 정가 환산 추정치입니다.
  cost: {
    aiMonthly: 340,          // 12월 AI API 사용료(원) — OpenAI US$0.21 + Claude 약 US$0.03 = US$0.24 (환율 약 1,426원 기준)
    aiSpendUsd: 0.24,        // OpenAI + Claude 합계
    aiOpenaiUsd: 0.21,       // OpenAI Platform December spend 실측 (US$0.21 / 한도 US$100.00)
    aiClaudeUsd: 0.03,       // Claude Console 실측 토큰(입력 213,708 · 출력 18,036, 최근 30일) × Haiku 5.5 정가($0.10 / $0.50 per 1M) 환산 추정치
    aiBudgetUsd: 100,        // OpenAI 월간 예산 한도 (US$100.00, 잔여 크레딧 US$4.79)
    aiRequests: 290,         // OpenAI API 호출 수 (Responses 및 Chat Completions 290건 · Claude 호출 수는 미집계)
    aiTokens: 1722605,       // 총 토큰 사용량 (OpenAI 1,490,861 + Claude 231,744)
    aiOpenaiTokens: 1490861, // OpenAI 총 토큰 (프롬프트 캐시 적중률 30.9%)
    aiClaudeTokens: 231744,  // Claude 총 토큰 (입력 213,708 + 출력 18,036)
    aiPeriod: "12월 실측",    // 집계 기준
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
