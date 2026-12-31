import { PortfolioArchiveState, PortfolioSheet } from '../types/portfolio';

export const USER_REFERENCE_IMAGE =
  '/assets/aistudio/699ca6e5-7149-4cdd-8b7a-c64fbece882c_d81ce8c9.jpeg';

export const DEFAULT_SHEETS: PortfolioSheet[] = [
  {
    id: 'sheet-01',
    number: '01',
    roman: 'I',
    title: '문학 오타쿠',
    description:
      "오래 전부터 책과 글을 좋아했습니다. 초등학교, 중학교, 고등학교까지, 학창생활 내내 단 한 번도 '책벌레'라는 별명과 떨어져 본 적이 없습니다. 꼭 작가가 되고 싶어 여러 글을 쓰고, 한때는 공모전이란 공모전에는 다 투고해 본 적도 있었지만, 현재는 정말 자랑할 만한 글을 꼭 처녀작 삼고 싶다는 마음에 투고하기 전까지 갈고닦는 중입니다.\n첨부한 링크들은 제가 썼던 글이 담겨 있는, 가장 인상깊었던 두 대회의 수상작 링크와, 썼던 한 편의 영문 소설입니다.\n새얼백일장 장원은 제게 처음으로 '허가받은' 기분이 들게 한 상이었습니다. 수상 소식을 들은 그 날, 나도 글을 써도 되겠구나라는 생각이 들었고, 한동안 시만 써댔던 것 같습니다.\n김유정 푸른문학상은, 고등학교 생활을 시작하며 글과 조금 멀어지게 된 저에게 '아직 할 수 있다'고 알려 준 상입니다. 글 쓰는 실력도, 글에 대한 열정도 점차 시드는 것 같았던 2학년 시기, 멀어진 친구에게서 온 안부 편지처럼, 푸른문학상은 제게 상을 주었습니다. 당시엔 청소년이어서 푸른문학상밖에 못 받았지만, 언젠가는 꼭 김유정 문학상을 받고 싶습니다.",
    links: [
      {
        id: 'link-01-1',
        label: '새얼백일장',
        url: 'http://www.saeul.org/bbs/?so_table=notice&mode=VIEW&num=211&category=&findType=&findWord=&sort1=&sort2=&page=1',
      },
      {
        id: 'link-01-2',
        label: '김유정 푸른문학상',
        url: 'https://www.kimyoujeong.org/bbs/board.php?bo_table=award_board&wr_id=268',
      },
      {
        id: 'link-01-3',
        label: 'Every ocean has a silver lingering',
        url: 'https://docs.google.com/document/d/1DiNjJB6fk4e46jNwc4e3yvzCFNipDE86Pb7THPqVFUo/edit?usp=drivesdk',
      },
    ],
    paperStyle: 'broadsheet',
    paperTone: '#f2e6ce',
    fastener: 'none',
    foldDirection: 'horizontal',
    photos: [
      {
        id: 'photo-01-1',
        url: '/assets/portfolio/sheet-01-01.jpg',
        caption: '',
        alt: '문학 오타쿠 사진 1',
      },
      {
        id: 'photo-01-2',
        url: '/assets/portfolio/sheet-01-02.jpg',
        caption: '',
        alt: '문학 오타쿠 사진 2',
      },
    ],
    placement: {
      xPct: 21.13,
      yPct: 39.88,
      rotate: -8.5,
      zIndex: 2,
    },
    engravingHint: 'bridge',
  },
  {
    id: 'sheet-02',
    number: '02',
    roman: 'II',
    title: '크라토스 부장',
    description:
      '미추홀 외국어 고등학교의 국제, 정치외교 동아리인 크라토스 동아리 부장!\n1년간 활동을 이끌며 참 다양한 활동들을 해나갔답니다..\n면담을 잡기 위해 교수님들께 문자도 보내보고,\n발로 뛰고 설명하며 동아리 홍보도 해보고,\n아이스브레이킹도 도전해보고..\n동아리를 이끌어가야 하는 선배이자 부장으로서, 부원들에게 하나라도 더 챙겨줘야겠다는 마음으로 맨땅에 헤딩하며 보낸 1년이었습니다. 혹도 많이 생겼지만, 그만큼 머리도 마음도 단단해졌어요.',
    links: [
      {
        id: 'link-02-1',
        label: '크라토스',
        url: 'https://www.instagram.com/mchkratos_2025?evlk=OW5wMHI3Nmg5OG5m',
      },
    ],
    paperStyle: 'correspondence',
    paperTone: '#ece0c7',
    fastener: 'wax',
    foldDirection: 'vertical',
    photos: [
      {
        id: 'photo-02-1',
        url: '/assets/portfolio/sheet-02-01.jpg',
        caption: '',
        alt: '크라토스 부장 사진 1',
      },
      {
        id: 'photo-02-2',
        url: '/assets/portfolio/sheet-02-02.jpg',
        caption: '',
        alt: '크라토스 부장 사진 2',
      },
      {
        id: 'photo-02-3',
        url: '/assets/portfolio/sheet-02-03.jpg',
        caption: '',
        alt: '크라토스 부장 사진 3',
      },
    ],
    placement: {
      xPct: 49.96,
      yPct: 24.5,
      rotate: 4.8,
      zIndex: 3,
    },
    engravingHint: 'compass',
  },
  {
    id: 'sheet-03',
    number: '03',
    roman: 'III',
    title: '창의적인 탐구광',
    description:
      "더글러스 호프스태터의 책 괴델, 에셔, 바흐를 신형철의 이상 평론과 연관지어 보고서를 쓰기도 하고, 우라사와 나오키의 만화 '몬스터'를 흄과 크립키, 바르트의 이름 이론과 엮어 '이름이란 임의적으로 변경될 수 있을까'를 탐구하기도 했습니다. 기숙사 학교의 소문 전파 속도를 탐구하고, 뇌과학과 공리주의를 연관해 밀의 질적 공리주의를 분석하기도 했습니다.\n학교에서 배운 내용에 떠오른 소재를 엮어 연구했고, 모르는 내용은 논문들로 조사하거나 선생님께 여쭤보았습니다.\n여러 분야를 넘나들며 학제적으로 연구하는 데는 능하다고 생각합니다.",
    links: [
      {
        id: 'link-03-1',
        label: '밀의 질적 공리주의의 뇌과학적 탐구',
        url: 'https://docs.google.com/document/d/1NG5B3nOhYmfgIPPhPjkrxYfKVkTADT1D/edit?usp=drivesdk&ouid=102862120970100354915&rtpof=true&sd=true',
      },
      {
        id: 'link-03-2',
        label: '괴델 에셔 바흐, 이상 연구',
        url: 'https://docs.google.com/document/d/1EU1ojwPHnsv8NnF5uK6uHTbuPNybFpf1D_6jqrAQbxA/edit?usp=drivesdk',
      },
      {
        id: 'link-03-3',
        label: '기숙사 소문 연구 (영문)',
        url: 'https://docs.google.com/document/d/1Zyci5XMZB3GvaQDkYpjwC_gWwnvidRfILugo_WxVz8M/edit?usp=drivesdk',
      },
    ],
    paperStyle: 'plate',
    paperTone: '#e8d9bc',
    fastener: 'tape',
    foldDirection: 'none',
    photos: [
      {
        id: 'photo-03-1',
        url: '/assets/portfolio/sheet-03-01.jpg',
        caption: '',
        alt: '창의적인 탐구광 사진 1',
      },
      {
        id: 'photo-03-2',
        url: '/assets/portfolio/sheet-03-02.jpg',
        caption: '',
        alt: '창의적인 탐구광 사진 2',
      },
      {
        id: 'photo-03-3',
        url: '/assets/portfolio/sheet-03-03.jpg',
        caption: '',
        alt: '창의적인 탐구광 사진 3',
      },
    ],
    placement: {
      xPct: 77.03,
      yPct: 48.0,
      rotate: -6.2,
      zIndex: 5,
    },
    engravingHint: 'grid',
  },
  {
    id: 'sheet-04',
    number: '04',
    roman: 'IV',
    title: '발표의 달인',
    description:
      '시험 문제도 틀린 적이 있고, 보고서도 잘못 쓴 적이 있습니다. 하지만 발표만큼은, ppt 만큼은 단 한 번도 못 했다는 말을 들어 본 적이 없습니다.\n\n저는 말하는 것을 사랑합니다. 인간에게 이토록 섬세한 언어가 있다는 것, 서로가 서로의 아주 작은 부분까지 말로 나눌 수 있다는 것은 실로 기적적인 일이라고 여기고, 바른 말을 하는 것도 중요하지만, 바르게 말하는 것도 못지않게 중요하다고 느낍니다. 제 말이 듣고 싶은 말이 되도록, 오래 남는 말이 되도록 발표도 ppt도 최선을 다합니다. 덕분에 학교에서도 영어학술제, 전공어 발표 대회, 영어 발표 대회 등 다양한 대회에 지원해 수상했고요. 앞으로도 발표 하나만큼은! 반드시 자부한다고 말씀드립니다.',
    links: [
      {
        id: 'link-04-1',
        label: '마르크스 경제학 발표',
        url: 'https://canva.link/jbet63fwffba9ra',
      },
      {
        id: 'link-04-2',
        label: '뮤지컬 헤드윅과 레비나스 윤리론 발표',
        url: 'https://canva.link/mwy3be89revy47h',
      },
      {
        id: 'link-04-3',
        label: '켄드릭 라마 Damn. 앨범과 사르트르 발표',
        url: 'https://canva.link/0bigwuh5wkyjuis',
      },
    ],
    paperStyle: 'ledger',
    paperTone: '#f4ebd7',
    fastener: 'pin',
    foldDirection: 'horizontal',
    photos: [
      {
        id: 'photo-04-1',
        url: '/assets/portfolio/sheet-04-01.jpg',
        caption: '',
        alt: '발표의 달인 사진 1',
      },
    ],
    placement: {
      xPct: 30.26,
      yPct: 71.0,
      rotate: 6.2,
      zIndex: 1,
    },
    engravingHint: 'botanical',
  },
  {
    id: 'sheet-05',
    number: '05',
    roman: 'V',
    title: '그래서 나는?',
    description:
      '혼자 사색하는 기쁨을 알지만 친구들과 노는 것도 좋아합니다. 핸드폰에 제 사진보다 친구들 찍어 줬던 사진이 더 많습니다. 여행에서 남는 건 사진이 아니라 감상이라고 생각하고 매일 일기를 씁니다. 며칠 전까지는 학교에서 24시간을 보내는 학생이었지만, 이제는 사회 속으로 첫발을 내딛기만을 기다리고 있는, 다음 장의 인생을 기다리는 사람입니다.',
    links: [],
    paperStyle: 'clipping',
    paperTone: '#eadbb9',
    fastener: 'clip',
    foldDirection: 'vertical',
    photos: [
      {
        id: 'photo-05-1',
        url: '/assets/portfolio/sheet-05-01.jpg',
        caption: '',
        alt: '그래서 나는? 사진 1',
      },
      {
        id: 'photo-05-2',
        url: '/assets/portfolio/sheet-05-02.jpg',
        caption: '',
        alt: '그래서 나는? 사진 2',
      },
      {
        id: 'photo-05-3',
        url: '/assets/portfolio/sheet-05-03.jpg',
        caption: '',
        alt: '그래서 나는? 사진 3',
      },
      {
        id: 'photo-05-4',
        url: '/assets/portfolio/sheet-05-04.jpg',
        caption: '',
        alt: '그래서 나는? 사진 4',
      },
      {
        id: 'photo-05-5',
        url: '/assets/portfolio/sheet-05-05.jpg',
        caption: '',
        alt: '그래서 나는? 사진 5',
      },
    ],
    placement: {
      xPct: 68.5,
      yPct: 71.5,
      rotate: -4.6,
      zIndex: 4,
    },
    engravingHint: 'type',
  },
];

export const DEFAULT_ARCHIVE_STATE: PortfolioArchiveState = {
  version: 4,
  meta: {
    siteTitle: '유가연의 기록들',
    ownerName: '유가연',
    introHeading: '아직은 부족함이 많지만, 갈수록 채워질 기록들입니다.',
    introBody:
      '종이 한 장 한 장을 자유롭게 옮기고, 클릭해 사진과 상세 설명, 관련 링크를 열어볼 수 있습니다.',
    contactEmail: 'dbrkdus08@gmail.com',
    instagramOrWeb: '',
  },
  sheets: DEFAULT_SHEETS,
  letter: {
    heading: '끝까지 읽어주셔서 감사합니다',
    body: '다섯 장의 기록을 모두 열어보셨군요.\n\n제 자료가, 이력이 남들에 비해 조촐하다는 것은 알고 있습니다. 12년이라는 시간 동안 학교에서 매일 최선을 다해 살아왔지만, 성인이 되어 홀로서는 건 처음이니까요.\n사실 포트폴리오를 만드는 일 역시 제게는 이번이 처음인, 하나의 도전이었습니다. 모자라는 부분도 서툰 부분도 많은 제 기록들을 읽어 주셔서 감사합니다. 제게 이렇게, 또 새로운 것에 도전하고 배워갈 수 있는 기회를 주셔서 진심으로 감사합니다. 결과가 바라던 대로 되지 않더라도, 이번 준비 과정에서 제가 배워간 것이 분명 있다고 느껴 기쁩니다.',
    signature: '— 유가연',
  },
};
