/* 배포할 때 바꾸는 값은 이 파일에 모았습니다. 비밀 키는 절대 넣지 않습니다. */
const CONFIG = {
  mode: 'demo',                 // 'demo' 시연용(로그인 없음, 가상 데이터) | 'production' 운영용(로그인 필수)
  homepageUrl: '',              // 인재키움 홈페이지 주소. 비어 있으면 홈페이지 버튼과 안내를 모두 숨깁니다.
  apiBase: '',                  // 운영 서버 주소. production에서 비어 있으면 아무 데이터도 열지 않습니다.
  contact: { tel: '031-726-0949', email: 'root@rootconsulting.co.kr' },
  minGroup: 5,                  // 기업 담당자에게 집계 결과를 보여 주는 최소 응답 인원
  demoToday: '2027-11-30',      // 관리자·기업 화면의 가상 기준일
  /* 단계별 참여 기간(일). from/to는 기준일에서 더하는 날짜입니다. */
  windows: {
    pre:  { base: 'start', from: -14, to: -1 },
    att:  { base: 'start', from: 0,   to: 0 },
    prac: { base: 'end',   from: 0,   to: 3 },
    post: { base: 'end',   from: 0,   to: 7 },
    plan: { base: 'end',   from: 0,   to: 7 },
    w4:   { base: 'w4',    from: 0,   to: 14 },
    m4:   { base: 'm4',    from: 0,   to: 14 }
  },
  /* 사후관리 알림 규칙. 운영 서버의 예약 작업이 같은 규칙을 사용합니다. */
  notices: [
    { when: '교육 14일 전', step: '사전 역량진단', who: '훈련생' },
    { when: '교육 1일 전', step: '교육 일정과 QR 출결 방법', who: '훈련생' },
    { when: '교육 종료 직후', step: '사후 역량평가와 실천계획', who: '훈련생' },
    { when: '교육 종료 4주 후', step: '현업 적용도 조사', who: '훈련생' },
    { when: '측정 시작 3일·7일 후', step: '미응답 재안내', who: '미응답 훈련생' },
    { when: '측정 마감 다음 날', step: '교육성과 리포트 갱신', who: '기업 HRD 담당자' }
  ]
};
