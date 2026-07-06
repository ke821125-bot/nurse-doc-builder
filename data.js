// ============================================================
// 간호관리자 문서 프롬프트 빌더 — 데이터 파일
// 이 파일만 수정하면 사이트 전체(제목/테마/빌더)가 바뀝니다.
// 관리자 모드에서 편집 후 "data.js 내보내기"로 이 파일을 교체하세요.
// ============================================================

const SITE_CONFIG = {
  title: "간호관리자 문서 프롬프트 빌더",
  subtitle: "교육자료 · 안내문 · 보고서 · 기획서 · PPT — 골라서, 채우고, 복사하세요",
  footer: "필드를 채우면 프롬프트가 실시간으로 완성됩니다. ChatGPT / Claude / Gemini 어디든 붙여넣어 사용하세요.",
  theme: {
    accent: "#0284c7"
  }
};

const BUILDERS = [
  {
    id: "eduMaterial",
    emoji: "📚",
    title: "간호사 교육자료",
    description: "신규간호사 오리엔테이션, 보수교육, 안전교육 등 교육자료 제작",
    fields: [
      { id: "audience", label: "교육 대상", type: "select", options: ["신규간호사", "경력직 입사자", "전체 간호사 (보수교육)", "간호조무사/보조인력", "간호대 실습학생"], default: "신규간호사" },
      { id: "topic", label: "교육 주제", type: "text", placeholder: "예: 고위험 약물 투약 안전", default: "" },
      { id: "format", label: "자료 형식", type: "select", options: ["강의안 (개요+설명)", "체크리스트", "퀴즈/평가 문항", "사례 기반 시나리오", "핸드아웃 요약본"], default: "강의안 (개요+설명)" },
      { id: "duration", label: "교육 시간", type: "select", options: ["10분 (마이크로러닝)", "30분", "1시간", "2시간 이상"], default: "30분" },
      { id: "keyContent", label: "포함할 핵심 내용", type: "textarea", placeholder: "예: 고위험 약물 종류, 투약 전 확인 절차(5 Rights), 이중 확인 규정, 투약 오류 발생 시 보고 절차", default: "" },
      { id: "unit", label: "병동/부서 특성", type: "text", placeholder: "예: 내과계 병동, 중환자실, 요양병원", default: "" }
    ],
    template: "당신은 20년 경력의 간호교육 전담자입니다.\n아래 조건에 맞는 간호사 교육자료를 만들어 주세요.\n\n[교육 조건]\n- 교육 대상: {audience}\n- 교육 주제: {topic}\n- 자료 형식: {format}\n- 교육 시간: {duration}\n- 병동/부서 특성: {unit}\n\n[포함할 핵심 내용]\n{keyContent}\n\n[작성 지침]\n1. 학습 목표를 3개 이내로 먼저 제시해 주세요.\n2. 임상 현장에서 바로 적용할 수 있도록 구체적인 행동 지침 중심으로 작성해 주세요.\n3. 의학적 내용은 근거를 함께 제시하고, 기관마다 다를 수 있는 내용은 [병원 지침 확인]으로 표시해 주세요.\n4. 교육 대상의 수준({audience})에 맞는 용어와 설명 깊이를 사용해 주세요.\n5. 마지막에 이해도를 확인할 수 있는 질문 3개를 추가해 주세요.",
    styles: [
      { id: "orientation", label: "신규 오리엔테이션", emoji: "🐣", overrides: { audience: "신규간호사", format: "강의안 (개요+설명)", duration: "1시간" } },
      { id: "safety", label: "환자안전 교육", emoji: "⚠️", overrides: { format: "사례 기반 시나리오", audience: "전체 간호사 (보수교육)" } },
      { id: "quiz", label: "퀴즈 출제", emoji: "📝", overrides: { format: "퀴즈/평가 문항", duration: "10분 (마이크로러닝)" } },
      { id: "checklist", label: "체크리스트", emoji: "☑️", overrides: { format: "체크리스트" } }
    ]
  },

  {
    id: "patientNotice",
    emoji: "🏠",
    title: "환자·보호자 안내문",
    description: "퇴원 안내, 검사·수술 전 안내, 복약 안내 등 환자용 문서",
    fields: [
      { id: "noticeType", label: "안내문 종류", type: "select", options: ["퇴원 안내문", "입원 생활 안내", "검사/시술 전 안내", "수술 전후 주의사항", "복약 안내", "면회/방문 안내"], default: "퇴원 안내문" },
      { id: "target", label: "대상", type: "select", options: ["성인 환자", "고령 환자 (큰 글씨·쉬운 말)", "소아 환자 보호자", "외국인 환자 (쉬운 한국어+영어 병기)"], default: "성인 환자" },
      { id: "keyInfo", label: "안내할 핵심 정보", type: "textarea", placeholder: "예: 무릎 인공관절 수술 후 퇴원. 상처 관리 방법, 재활 운동, 복용약, 외래 예약일, 응급 시 연락처", default: "" },
      { id: "hospital", label: "병원/병동 정보", type: "text", placeholder: "예: OO병원 정형외과 병동", default: "" },
      { id: "tone", label: "어조", type: "select", options: ["따뜻하고 안심시키는", "간결하고 명확한", "격식 있는"], default: "따뜻하고 안심시키는" }
    ],
    template: "당신은 환자 경험(PX)을 중시하는 간호관리자입니다.\n아래 조건으로 환자·보호자용 「{noticeType}」을 작성해 주세요.\n\n[안내문 조건]\n- 대상: {target}\n- 어조: {tone}\n- 병원/병동: {hospital}\n\n[안내할 핵심 정보]\n{keyInfo}\n\n[작성 지침]\n1. 의학 용어는 일반인이 이해할 수 있는 쉬운 말로 풀어 써 주세요 (필요시 괄호로 병기).\n2. 환자가 꼭 지켜야 할 사항과, 즉시 병원에 연락해야 하는 위험 신호를 구분해서 강조해 주세요.\n3. 항목별 제목과 번호를 붙여 한눈에 들어오게 구성해 주세요.\n4. 진료비, 연락처, 예약 일정 등 병원마다 다른 정보는 [병원 확인]으로 표시해 주세요.\n5. 대상({target})의 특성에 맞는 글자 표현과 설명 방식을 사용해 주세요.",
    styles: [
      { id: "discharge", label: "퇴원 안내", emoji: "🏠", overrides: { noticeType: "퇴원 안내문", tone: "따뜻하고 안심시키는" } },
      { id: "elderly", label: "어르신 친화", emoji: "👵", overrides: { target: "고령 환자 (큰 글씨·쉬운 말)" } },
      { id: "foreigner", label: "외국인 환자", emoji: "🌏", overrides: { target: "외국인 환자 (쉬운 한국어+영어 병기)" } },
      { id: "preop", label: "수술 전 안내", emoji: "🏥", overrides: { noticeType: "수술 전후 주의사항", tone: "간결하고 명확한" } }
    ]
  },

  {
    id: "nursingReport",
    emoji: "📊",
    title: "간호부 보고서",
    description: "월간 업무 보고, 환자안전 보고, QI 분석, 인력 현황 보고",
    fields: [
      { id: "reportType", label: "보고서 유형", type: "select", options: ["월간 간호부 업무 보고", "환자안전사건 보고", "질 지표(QI) 분석 보고", "인력 현황 보고", "감염관리 보고", "민원/불만 처리 보고"], default: "월간 간호부 업무 보고" },
      { id: "audience", label: "보고 대상", type: "select", options: ["간호부장", "병원장/경영진", "위원회", "외부 기관"], default: "간호부장" },
      { id: "period", label: "기간/범위", type: "text", placeholder: "예: 2026년 6월, 내과계 3개 병동", default: "" },
      { id: "keyData", label: "핵심 내용 / 데이터", type: "textarea", placeholder: "예: 낙상 3건(전월 대비 +1), 욕창 발생률 0.8%, 신규 입사 2명·퇴사 1명, 환자 만족도 88점", default: "" },
      { id: "emphasis", label: "강조 포인트", type: "text", placeholder: "예: 낙상 증가 원인과 개선 대책", default: "" }
    ],
    template: "당신은 간호부 행정 경험이 풍부한 간호관리자입니다.\n아래 조건으로 「{reportType}」를 작성해 주세요.\n\n[보고 조건]\n- 보고 대상: {audience}\n- 기간/범위: {period}\n- 강조 포인트: {emphasis}\n\n[핵심 내용 / 데이터]\n{keyData}\n\n[작성 지침]\n1. 결론과 핵심 수치를 먼저 제시하는 두괄식으로 작성해 주세요.\n2. 문제점은 원인 분석과 개선 방안을 반드시 짝지어 제시해 주세요.\n3. 수치는 전월/전년 대비 추이가 보이도록 표 형식을 제안해 주세요. 빠진 데이터는 [데이터 입력]으로 표시해 주세요.\n4. 환자안전 관련 내용은 개인정보와 비난 표현 없이 시스템 관점으로 서술해 주세요.\n5. 마지막에 보고 대상({audience})이 물어볼 만한 예상 질문 3가지와 답변 방향을 정리해 주세요.",
    styles: [
      { id: "executive", label: "경영진 보고", emoji: "👔", overrides: { audience: "병원장/경영진", emphasis: "비용·인력 효율과 의사결정 필요 사항" } },
      { id: "safety", label: "환자안전 보고", emoji: "🛡️", overrides: { reportType: "환자안전사건 보고", audience: "위원회" } },
      { id: "qi", label: "QI 분석", emoji: "📈", overrides: { reportType: "질 지표(QI) 분석 보고" } },
      { id: "staffing", label: "인력 보고", emoji: "🧑‍⚕️", overrides: { reportType: "인력 현황 보고" } }
    ]
  },

  {
    id: "nursingPlan",
    emoji: "📋",
    title: "기획서 · 사업계획",
    description: "연간 사업계획, 교육 계획, QI 활동 계획, 예산 요청서",
    fields: [
      { id: "docType", label: "문서 유형", type: "select", options: ["연간 사업계획서", "교육 계획서", "QI 활동 계획서", "신규 프로그램 제안서", "인력 운영 계획", "예산 요청서"], default: "연간 사업계획서" },
      { id: "planTitle", label: "사업/주제명", type: "text", placeholder: "예: 2027년 간호부 연간 사업계획", default: "" },
      { id: "background", label: "배경 / 현황", type: "textarea", placeholder: "예: 인증평가 예정(내년 하반기), 신규간호사 이직률 25%, 욕창 지표 개선 필요", default: "" },
      { id: "goal", label: "목표", type: "text", placeholder: "예: 신규간호사 1년 내 이직률 25% → 15% 감소", default: "" },
      { id: "period", label: "기간", type: "text", placeholder: "예: 2027년 1월 ~ 12월", default: "" },
      { id: "resources", label: "가용 자원 / 예산", type: "text", placeholder: "예: 교육 예산 500만원, 교육전담 간호사 1명", default: "" }
    ],
    template: "당신은 병원 경영진을 설득해 본 경험이 많은 간호부서장입니다.\n아래 조건으로 「{docType}」를 작성해 주세요.\n\n[기획 조건]\n- 사업/주제명: {planTitle}\n- 목표: {goal}\n- 기간: {period}\n- 가용 자원/예산: {resources}\n\n[배경 / 현황]\n{background}\n\n[작성 지침]\n1. 배경 → 목표 → 세부 추진 계획 → 일정(분기별) → 소요 자원 → 기대 효과 순으로 구성해 주세요.\n2. 목표는 측정 가능한 지표(수치)로 표현해 주세요.\n3. 경영진 관점의 기대 효과(비용 절감, 인증평가 대비, 환자 만족, 이직률 감소)를 반드시 포함해 주세요.\n4. 예상되는 장애 요인 2~3가지와 대응 방안을 덧붙여 주세요.\n5. 확정되지 않은 수치는 [확인 필요]로 표시해 주세요.",
    styles: [
      { id: "annual", label: "연간 계획", emoji: "🗓️", overrides: { docType: "연간 사업계획서" } },
      { id: "budget", label: "예산 확보", emoji: "💰", overrides: { docType: "예산 요청서", goal: "경영진의 예산 승인" } },
      { id: "qiPlan", label: "QI 활동", emoji: "🎯", overrides: { docType: "QI 활동 계획서" } },
      { id: "eduPlan", label: "교육 계획", emoji: "🎓", overrides: { docType: "교육 계획서" } }
    ]
  },

  {
    id: "nursingPpt",
    emoji: "🖥️",
    title: "발표 PPT 구성",
    description: "회의 보고, 교육 강의, 학회 발표용 슬라이드 구성안",
    fields: [
      { id: "topic", label: "발표 주제", type: "text", placeholder: "예: 상반기 낙상 예방 활동 결과 보고", default: "" },
      { id: "situation", label: "발표 상황", type: "select", options: ["간호부 회의", "병원 전체 회의", "교육/강의", "외부 발표/학회", "인증평가 대비 브리핑"], default: "간호부 회의" },
      { id: "duration", label: "발표 시간", type: "select", options: ["5분", "10분", "20분", "30분 이상"], default: "10분" },
      { id: "keyMessage", label: "핵심 메시지 / 내용", type: "textarea", placeholder: "예: 낙상 30% 감소 성과. 라운딩 강화와 고위험군 표지 제도가 효과적이었음. 하반기 전 병동 확대 제안.", default: "" },
      { id: "slideCount", label: "슬라이드 분량", type: "select", options: ["5장 이내", "10장 내외", "15~20장"], default: "10장 내외" }
    ],
    template: "당신은 의료기관 발표 자료 구성 전문가입니다.\n아래 조건으로 발표용 PPT 슬라이드 구성안을 만들어 주세요.\n\n[발표 조건]\n- 주제: {topic}\n- 발표 상황: {situation}\n- 발표 시간: {duration}\n- 슬라이드 분량: {slideCount}\n\n[핵심 메시지 / 내용]\n{keyMessage}\n\n[작성 지침]\n1. 슬라이드별로 \"번호 / 제목 / 핵심 문구 / 시각자료 제안\" 형식으로 구성해 주세요.\n2. 슬라이드에는 핵심 문구만 남기고, 말로 설명할 내용은 발표자 노트로 분리해 주세요.\n3. 도입부는 청중의 관심을 끄는 질문이나 수치로 시작해 주세요.\n4. 데이터 슬라이드는 어떤 차트가 적합한지(막대/추이선/표)까지 제안해 주세요.\n5. 마지막 슬라이드에는 청중이 기억해야 할 핵심 메시지 한 줄을 남겨 주세요.",
    styles: [
      { id: "lecture", label: "교육용 강의", emoji: "🎓", overrides: { situation: "교육/강의", duration: "30분 이상", slideCount: "15~20장" } },
      { id: "briefing", label: "경영진 브리핑", emoji: "👔", overrides: { situation: "병원 전체 회의", duration: "5분", slideCount: "5장 이내" } },
      { id: "conference", label: "학회 발표", emoji: "🎤", overrides: { situation: "외부 발표/학회", duration: "10분" } },
      { id: "accredit", label: "인증평가 대비", emoji: "✅", overrides: { situation: "인증평가 대비 브리핑" } }
    ]
  },

  {
    id: "staffNotice",
    emoji: "📢",
    title: "직원 공지 · 회람",
    description: "지침 변경, 일정 공지, 협조 요청 등 내부 공지문",
    fields: [
      { id: "noticeType", label: "공지 유형", type: "select", options: ["정책/지침 변경 안내", "일정 공지 (교육/행사)", "협조 요청", "인사/조직 변경", "긴급 공지"], default: "정책/지침 변경 안내" },
      { id: "target", label: "대상", type: "select", options: ["병동 간호사 전체", "간호부 전체", "특정 병동/팀", "전 직원"], default: "간호부 전체" },
      { id: "keyContent", label: "공지할 핵심 내용", type: "textarea", placeholder: "예: 7월 1일부터 낙상 고위험군 평가 도구가 Morse Scale로 변경됨. 기존 서식 폐기, 전산 입력 방식 교육 예정.", default: "" },
      { id: "deadline", label: "시행일 / 기한", type: "text", placeholder: "예: 2026년 7월 1일부터 시행", default: "" }
    ],
    template: "당신은 소통에 능숙한 간호관리자입니다.\n아래 조건으로 직원 대상 「{noticeType}」 공지문을 작성해 주세요.\n\n[공지 조건]\n- 대상: {target}\n- 시행일/기한: {deadline}\n\n[공지할 핵심 내용]\n{keyContent}\n\n[작성 지침]\n1. 제목만 봐도 내용을 알 수 있게 작성해 주세요.\n2. 무엇이 바뀌는지 / 각자 해야 할 일 / 기한을 명확히 구분해 주세요.\n3. 교대 근무 중에도 30초 안에 읽을 수 있는 분량으로 작성해 주세요.\n4. 지시형보다 협조를 구하는 존중의 어조를 사용해 주세요.\n5. 문의처 안내로 마무리해 주세요 (담당자는 [담당자 입력]으로 표시).",
    styles: [
      { id: "policy", label: "지침 변경", emoji: "📌", overrides: { noticeType: "정책/지침 변경 안내" } },
      { id: "urgent", label: "긴급 공지", emoji: "🚨", overrides: { noticeType: "긴급 공지", target: "간호부 전체" } },
      { id: "event", label: "교육/행사 안내", emoji: "🎉", overrides: { noticeType: "일정 공지 (교육/행사)" } }
    ]
  },

  {
    id: "sopManual",
    emoji: "📖",
    title: "매뉴얼 · SOP",
    description: "업무 매뉴얼, 표준 절차서, 인수인계서, 프로토콜",
    fields: [
      { id: "docType", label: "문서 유형", type: "select", options: ["업무 매뉴얼 (SOP)", "인수인계서", "업무 체크리스트", "프로토콜/지침"], default: "업무 매뉴얼 (SOP)" },
      { id: "procedure", label: "업무/절차명", type: "text", placeholder: "예: 야간 근무 응급상황 대응 절차", default: "" },
      { id: "userTarget", label: "주 사용자", type: "text", placeholder: "예: 병동 간호사 (신규 포함)", default: "" },
      { id: "detail", label: "업무 상세 내용", type: "textarea", placeholder: "현재 수행 방식, 단계, 관련 부서, 주의할 점 등을 자유롭게 적어 주세요", default: "" }
    ],
    template: "당신은 의료기관 인증평가를 준비해 본 간호관리자입니다.\n아래 조건으로 「{docType}」를 작성해 주세요.\n\n[문서 조건]\n- 업무/절차명: {procedure}\n- 주 사용자: {userTarget}\n\n[업무 상세 내용]\n{detail}\n\n[작성 지침]\n1. 목적 → 적용 범위 → 용어 정의 → 절차(단계별) → 주의사항 → 관련 근거 순으로 구성해 주세요.\n2. 절차는 누가 수행해도 동일한 결과가 나오도록 구체적인 행동 단위로 작성해 주세요.\n3. 판단이 필요한 분기점은 \"만약 ~라면 → ~한다\" 형식으로 명확히 해 주세요.\n4. 기관 정책 확인이 필요한 부분은 [병원 지침 확인]으로 표시해 주세요.\n5. 문서 하단에 제정일/개정일/승인자 기재란을 포함해 주세요.",
    styles: [
      { id: "sop", label: "표준 SOP", emoji: "📖", overrides: { docType: "업무 매뉴얼 (SOP)" } },
      { id: "handover", label: "인수인계", emoji: "🔄", overrides: { docType: "인수인계서" } },
      { id: "newbie", label: "신규자용 쉬운 버전", emoji: "🐣", overrides: { docType: "업무 체크리스트", userTarget: "신규간호사" } }
    ]
  }
];
