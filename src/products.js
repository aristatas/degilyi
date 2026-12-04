import consultingImage from './assets/consulting.jpg';

export const products = [
  {
    id: 'us-online-data-science-coffee-chat',
    type: 'consulting',
    topics: ['analysis'],
    title: '온라인 데이터 사이언스 미국 대학원 커피챗',
    summary: '미국 대학원의 온라인 데이터 사이언스 과정에 대해 이야기하는 1:1 커피챗입니다.',
    description: '문과 출신 Georgia Tech Analytics 석사 재학생과 지원 준비부터 실제 수업 경험까지 30분 동안 이야기해요.',
    format: '전화 통화 · 30분',
    price: 14900,
    image: consultingImage,
    detailSections: [
      {
        title: '이런 분들에게 도움이 될 수 있어요',
        items: [
          '미국 온라인 대학원 생활이 궁금하신 분',
          '실제 온라인 대학원 지원을 앞두신 분',
          '대학원에 진학한 선배들의 이야기가 알고 싶으신 분',
        ],
      },
      {
        title: '이런 경험을 말씀 드릴 수 있어요',
        items: [
          '지원하게 된 계기, 제가 준비한 서류와 준비 과정',
          '타 온라인 과정과 비교한 후 조지아텍 Analytics를 선택한 이유',
          '수업의 난이도와 만족도',
        ],
      },
      {
        title: '저는 이런 사람이에요',
        items: [
          '미국 Georgia Tech Analytics 석사 과정 재학 중',
          '학부 정치외교학, 법학 전공',
          '현 마케팅 데이터 컨설팅 에이전시 근무 중',
        ],
      },
      {
        title: '신청 방법',
        items: [
          'Google 폼에 이름, 이메일, 통화 가능한 시간대를 적어 제출해 주세요.',
          '이메일로 통화 시간을 조율하고 14,900원 계좌이체 방법을 안내해 드려요.',
          '입금 확인 후 예약이 확정돼요. 정해진 시간에 30분간 전화로 이야기합니다.',
        ],
      },
    ],
    sample: false,
    action: {
      label: 'Google 폼으로 신청하기',
      url: 'https://docs.google.com/forms/d/e/1FAIpQLSdmGMfQeTX2jqcfENNhuklqDpmVuz1Oz4VY-vc18LNJlL9KQw/viewform',
    },
  },
];
