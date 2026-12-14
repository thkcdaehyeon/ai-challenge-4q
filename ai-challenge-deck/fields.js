/*
  채워야 할 값의 목록입니다. 발표 자료의 [발표 전 점검]과 team.html 의 '숫자 입력 현황'이 이 목록을 씁니다.
  값 자체는 data.js 에서 고칩니다. 이 파일은 고칠 일이 거의 없습니다.

  owner  담당자 번호 (0 김해인, 1 박채연, 2 김대현)
  slide  이 값이 들어가는 슬라이드 id
*/
window.FIELDS = [
  // 사례 1: 서비스/CRM 업무 챗봇
  { path: "tools.crm.before.value", label: "문의 1건 답 확인 시간 · 도입 전", owner: 0, slide: "s-case-crm", group: "서비스/CRM 챗봇",
    how: "지난주 실제 문의 10건을 골라 기존 방식(엑셀·메신저)으로 다시 찾으며 초시계로 잽니다. 평균을 적습니다." },
  { path: "tools.crm.after.value", label: "문의 1건 답 확인 시간 · 도입 후", owner: 0, slide: "s-case-crm", group: "서비스/CRM 챗봇",
    how: "같은 10건을 챗봇에 묻고 답을 확인할 때까지 잽니다. 평균을 적습니다." },
  { path: "tools.crm.sample", label: "전·후를 잰 문의 표본 건수", owner: 0, slide: "s-case-crm", group: "서비스/CRM 챗봇",
    how: "위 측정에 쓴 실제 문의 수입니다." },
  { path: "tools.crm.perMonth", label: "한 달 문의 건수(팀 전체)", owner: 0, slide: "s-impact", group: "서비스/CRM 챗봇",
    how: "12/8~12/11 나흘 동안 받은 문의 수를 세어 근무일 20일로 환산합니다." },
  { path: "tools.crm.users", label: "챗봇 실사용자 수", owner: 2, slide: "s-case-crm", group: "서비스/CRM 챗봇",
    how: "대화 기록 테이블에서 사용자 수를 셉니다. 제작자와 테스트 계정은 제외합니다." },
  { path: "tools.crm.uses", label: "챗봇 누적 질문 수", owner: 2, slide: "s-case-crm", group: "서비스/CRM 챗봇",
    how: "대화 기록 테이블에서 실제 질문 수를 셉니다." },
  { path: "tools.crm.checked", label: "정확도를 검증한 질문 수", owner: 0, slide: "s-case-crm", group: "서비스/CRM 챗봇",
    how: "실제 질문 30건의 답을 원본 자료와 대조합니다." },
  { path: "tools.crm.correct", label: "그중 답이 정확했던 수", owner: 0, slide: "s-case-crm", group: "서비스/CRM 챗봇",
    how: "틀린 답과 못 찾은 답은 따로 기록해 자료를 보강합니다." },

  // 사례 2: 구매 발주·입고·재고 관리
  { path: "tools.purchase.before.value", label: "발주 검토 1회 소요 시간 · 도입 전", owner: 1, slide: "s-case-purchase", group: "구매·재고 관리",
    how: "엑셀로 품목별 소진일과 발주 수량을 계산하던 방식으로 한 번 수행하며 시간을 잽니다." },
  { path: "tools.purchase.after.value", label: "발주 검토 1회 소요 시간 · 도입 후", owner: 1, slide: "s-case-purchase", group: "구매·재고 관리",
    how: "같은 검토를 앱으로 수행합니다. 엑셀 업로드부터 발주 품목 확정까지 시간을 잽니다." },
  { path: "tools.purchase.sample", label: "전·후를 잰 발주 검토 횟수", owner: 1, slide: "s-case-purchase", group: "구매·재고 관리",
    how: "위 측정을 몇 회 수행했는지 적습니다." },
  { path: "tools.purchase.perMonth", label: "한 달 발주 검토 횟수", owner: 1, slide: "s-impact", group: "구매·재고 관리",
    how: "통상 한 달에 몇 번 발주 검토를 하는지 적습니다." },
  { path: "tools.purchase.orders", label: "앱으로 등록한 실제 발주 건수", owner: 1, slide: "s-case-purchase", group: "구매·재고 관리",
    how: "이번 주 실제 발주를 앱의 [발주 관리]에 등록한 건수입니다." },

  // 사례 3: 전사 업무 요청·협업 관리 (2026-12-10 시범 운영 실측 + 전사 적용 예상 시나리오 반영)
  { path: "tools.collab.before.value", label: "반복 문의 1건 해결 시간 · 도입 전(예상치)", owner: 1, slide: "s-case-collab", group: "업무 요청·협업",
    how: "담당자에게 직접 문의해 해결하던 평균 예상 소요 시간(20분)입니다." },
  { path: "tools.collab.after.value", label: "반복 문의 1건 해결 시간 · 도입 후(예상치)", owner: 1, slide: "s-case-collab", group: "업무 요청·협업",
    how: "승인된 지식·매뉴얼 검색으로 해결하는 예상 소요 시간(3분)입니다." },
  { path: "tools.collab.savedMonthlyHours", label: "전사 적용 월 절감 시간 · 중간 시나리오(예상치)", owner: 1, slide: "s-impact", group: "업무 요청·협업",
    how: "반복 문의(638분) + 진행 확인 문의(600분) + 제품 문의(480분) = 월 1,718분(약 28.6시간) 예상치입니다." },
  { path: "tools.collab.savedYearlyHours", label: "전사 적용 연 절감 시간 · 중간 시나리오(예상치)", owner: 1, slide: "s-case-collab", group: "업무 요청·협업",
    how: "중간 시나리오 기준 연 344시간(보수 130시간 ~ 낙관 896시간) 예상치입니다." },
  { path: "tools.collab.requests", label: "12/10 시범 운영 실측 업무 요청 수", owner: 1, slide: "s-case-collab", group: "업무 요청·협업",
    how: "2026-12-10 실제 앱 확인 기준 등록된 요청 건수(완료 3 · 지연 1)입니다." },
  { path: "tools.collab.depts", label: "대시보드 현황 관리 부서 수", owner: 1, slide: "s-case-collab", group: "업무 요청·협업",
    how: "부서별 현황에 구성된 7개 부서(SCM·인프라·CX·물류·디자인·IT·경영지원)입니다." },
  { path: "tools.collab.knowledge", label: "12/10 시범 운영 승인 지식·자료 수", owner: 1, slide: "s-case-collab", group: "업무 요청·협업",
    how: "매뉴얼 1건 + 승인 엑셀 3개 + 승인 제품 1개 합계입니다." },
  { path: "tools.collab.excelRows", label: "승인 완료된 엑셀 지식 행 수", owner: 1, slide: "s-case-collab", group: "업무 요청·협업",
    how: "AI 열 분석 및 관리자 승인을 거쳐 지식 검색에 반영된 엑셀 3개(1,089행)입니다." },

  // 공통 · 거버넌스 점검
  { path: "project.measurePeriod", label: "전·후 시간을 측정한 기간", owner: 2, slide: "s-impact", group: "공통·거버넌스",
    how: "예) 12/8~12/11" },
  { path: "team.2.dept", label: "김대현 소속 부서명", owner: 2, slide: "s-team", group: "공통·거버넌스",
    how: "챌린지 부서 인정 단위에 맞는 이름으로 적습니다. 예) IT센터" },
  { path: "cost.aiMonthly", label: "월 AI API(gpt-6-luna) 사용료(원)", owner: 2, slide: "s-concerns", group: "공통·거버넌스",
    how: "gpt-6-luna API 청구액(원)을 적습니다. AWS 인프라 실측 월 39,000원과 합산해 총 운영비로 표시됩니다." },
];

window.CONFIRMS = [
  { key: "projectName", label: "프로젝트명이 Project Plan 등록명과 일치하는지", owner: 2, slide: "s-cover" },
  { key: "team", label: "구성원별 기여 내용이 Project Plan의 R&R과 일치하는지", owner: 2, slide: "s-team" },
  { key: "screenshots", label: "사례 3장의 화면 캡처를 실사용 화면(민감정보 마스킹)으로 교체했는지", owner: 2, slide: "s-case-crm" },
  { key: "claims", label: "각 사례 슬라이드의 기능 설명이 실제 동작과 일치하는지", owner: 0, slide: "s-case-crm" },
  { key: "license", label: "AGPL-3.0 사내 내부 전용 사용 조건을 최종 확인했는지", owner: 2, slide: "s-concerns" },
];

/*
  발표 순서. speaker 는 담당자 번호(0 김해인, 1 박채연, 2 김대현), secs 는 초.
  발표자나 시간을 바꾸려면 여기만 고칩니다. 발표 자료의 메모와 team.html 의 표에 함께 반영됩니다.
*/
window.TALK = [
  { id: "s-cover", title: "표지", speaker: 2, secs: 20 },
  { id: "s-workflow", title: "1. 앱 플랫폼 소개 · 현업이 쉽게 만드는 방식", speaker: 2, secs: 55 },
  { id: "s-platform", title: "1. 앱 플랫폼 소개 · 이를 뒷받침하는 플랫폼 기반", speaker: 2, secs: 30 },
  { id: "s-case-crm", title: "2. 사례 1 · 서비스/CRM 업무 챗봇", speaker: 0, secs: 55 },
  { id: "s-case-purchase", title: "2. 사례 2 · 구매 발주·입고·재고 관리", speaker: 1, secs: 55 },
  { id: "s-case-collab", title: "2. 사례 3 · 전사 업무 요청·협업 관리", speaker: 1, secs: 55 },
  { id: "s-demo", title: "2. 실사용 화면 시연", speaker: 0, secs: 90 },
  { id: "s-impact", title: "2. 업무 개선 성과 종합", speaker: 2, secs: 45 },
  { id: "s-expansion", title: "3. 사내 전반 확장 방안 (IT 통제 · 현업 자율)", speaker: 2, secs: 50 },
  { id: "s-toss", title: "3. 외부 도입 검증 · 토스(Toss) 사례", speaker: 2, secs: 30 },
  { id: "s-concerns", title: "3. 우려 사항 정리 (보안 · 스펙/비용 · 운영)", speaker: 2, secs: 45 },
  { id: "s-team", title: "팀 역할 (3개 부서 협업)", speaker: 2, secs: 25 },
  { id: "s-close", title: "마무리", speaker: 2, secs: 20 },
];
