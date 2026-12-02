import consultingImage from './assets/consulting.jpg';

export const products = [
  {
    id: 'us-online-data-science-coffee-chat',
    type: 'consulting',
    topics: ['analysis'],
    title: '온라인 데이터 사이언스 미국 대학원 커피챗',
    summary: '미국 대학원의 온라인 데이터 사이언스 과정에 대해 이야기하는 1:1 커피챗입니다.',
    description: '미국 대학원의 온라인 데이터 사이언스 과정에 관해 궁금한 점을 전화로 이야기해요. 통화는 30분 동안 진행합니다.',
    format: '전화 통화 · 30분',
    price: 4900,
    image: consultingImage,
    detailTitle: '신청 방법',
    details: [
      '카카오톡 1:1 오픈채팅으로 연락해 가능한 통화 시간을 함께 정해요.',
      '시간이 정해지면 채팅에서 4,900원 계좌이체 방법을 안내해 드려요.',
      '입금 확인 후 예약이 확정돼요. 정해진 시간에 30분간 전화로 이야기합니다.',
    ],
    sample: false,
    action: {
      label: '오픈채팅으로 신청하기',
      url: 'https://open.kakao.com/o/sRXLGHZi',
    },
  },
];
