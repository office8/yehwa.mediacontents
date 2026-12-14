export type BoothCategory = 'intro' | 'curriculum' | 'achievement' | 'interactive';

export type BoothVisualType =
  | 'viewfinder'
  | 'gate'
  | 'pipeline'
  | 'video'
  | 'design'
  | 'roadmap'
  | 'certifications'
  | 'awards'
  | 'careers'
  | 'mission'
  | 'aptitude'
  | 'welcome';

export interface StudioBooth {
  id: string;
  number: string;
  shortTitle: string;
  title: string;
  subtitle: string;
  category: BoothCategory;
  categoryLabel: string;
  visualType: BoothVisualType;
  pdfPageRef: string;
  cameraMeta: string;
  gridX: number;
  gridY: number;
  accentHex: string;
  summary: string;
  highlights: { label: string; detail: string; tag?: string }[];
  directorNote: string;
}

export const GRID_COLS = 11;
export const GRID_ROWS = 7;

export const START_POSITION = { x: 5, y: 6 };

export const PIPELINE_STEPS = [
  {
    step: '01',
    name: '기획',
    eng: 'PLANNING',
    desc: '아이디어를 구체화하고 방향을 설계합니다',
    tools: '스토리보드 · 콘셉트 시트 · 기획서',
  },
  {
    step: '02',
    name: '촬영',
    eng: 'SHOOTING',
    desc: '현장을 담아 이야기를 만듭니다',
    tools: 'DSLR/미러리스 · 3점 조명 · 짐벌/마이크',
  },
  {
    step: '03',
    name: '편집',
    eng: 'EDITING',
    desc: '장면을 다듬어 흐름을 완성합니다',
    tools: 'Premiere Pro · After Effects · 색보정',
  },
  {
    step: '04',
    name: '디자인',
    eng: 'DESIGN',
    desc: '시각적으로 표현해 가치를 더합니다',
    tools: 'Photoshop · Illustrator · 브랜드 디자인',
  },
  {
    step: '05',
    name: '공개',
    eng: 'PUBLISH',
    desc: '세상과 연결하며 작품을 공유합니다',
    tools: '유튜브 채널 · 공모전 출품 · 포트폴리오',
  },
];

export const CORE_TRACKS = [
  {
    num: '01',
    title: '영상 촬영·편집',
    lead: '카메라와 조명을 다루고 편집과 색보정을 거쳐 방송, 영화, 광고 영상을 만듭니다.',
    skills: ['카메라 앵글·구도 연출', '스튜디오 조명 세팅', '컷 편집 및 모션 그래픽', '컬러 그레이딩(색보정)'],
  },
  {
    num: '02',
    title: '그래픽·디자인',
    lead: '포스터와 광고, 브랜드와 캐릭터를 디자인합니다.',
    skills: ['포스터·편집 그래픽', '광고 크리에이티브', '브랜드 아이덴티티(BI)', '캐릭터·일러스트레이션'],
  },
];

export const ROADMAP_YEARS = [
  {
    year: '01',
    grade: '1학년',
    title: '기초 역량 형성',
    accent: '#F2C97D',
    items: ['촬영과 디자인 기초 다지기', '프로그램 익히기', '첫 작품 만들기'],
    caption: '카메라 파지법부터 포토샵·프리미어 기초 툴까지, 나만의 첫 작품을 완성합니다.',
  },
  {
    year: '02',
    grade: '2학년',
    title: '심화 실습 & 도전',
    accent: '#63A4FF',
    items: ['분야별 심화 실습하기', '공모전·대회 도전하기', '자격증 취득하기'],
    caption: '영상·그래픽 실무 프로젝트를 진행하고 국가기술자격증과 전국 대회에 도전합니다.',
  },
  {
    year: '03',
    grade: '3학년',
    title: '완성 & 진로 도약',
    accent: '#91C2FF',
    items: ['졸업작품과 포트폴리오 완성하기', '취업과 진학 준비하기'],
    caption: '3년간의 성장을 담은 포트폴리오를 완성하고 원하는 미디어 현장과 대학으로 나아갑니다.',
  },
];

export const CERTIFICATIONS = [
  {
    code: 'NQF-01',
    name: '컴퓨터그래픽스운용기능사',
    issuer: '고용노동부 · 한국산업인력공단',
    desc: '국가가 인정하는 실무 역량으로 전문성을 증명합니다.',
    focus: '시각디자인 레이아웃 · 2D 그래픽 실무',
  },
  {
    code: 'KPC-02',
    name: 'GTQ (그래픽기술자격)',
    issuer: '한국생산성본부 (KPC)',
    desc: '그래픽 분야의 표준 자격으로 창의적 역량을 입증합니다.',
    focus: '포토샵/일러스트 실무 편집 · 이미지 합성',
  },
  {
    code: 'NQF-03',
    name: '멀티미디어콘텐츠제작전문가',
    issuer: '한국생산성본부 (KPC)',
    desc: '콘텐츠 기획부터 제작까지 융합 역량을 키웁니다.',
    focus: '영상·음향·웹 그래픽 통합 제작',
  },
];

export const AWARDS = [
  {
    num: '01',
    title: '전국기능경기대회',
    prize: '은메달 · 동메달',
    field: '그래픽·미디어 직종',
    note: '전국 대표 기능 인재들과 실력을 겨루어 값진 메달을 수상했습니다.',
  },
  {
    num: '02',
    title: '청소년광고대회',
    prize: '특선 2팀',
    field: '크리에이티브 광고 기획·디자인',
    note: '기발한 카피와 설득력 있는 비주얼로 두 팀이 나란히 특선에 올랐습니다.',
  },
  {
    num: '03',
    title: '충남청소년단편영화제',
    prize: '은상',
    field: '단편영화 연출·촬영·편집',
    note: '학생들이 직접 시나리오부터 촬영, 편집까지 완성한 작품으로 은상을 거머쥐었습니다.',
  },
  {
    num: '04',
    title: '채움119 UCC 제작대회',
    prize: '동상',
    field: '공익 영상 캠페인 제작',
    note: '생활 안전 메시지를 재치 있는 영상 문법으로 풀어내 수상의 영예를 안았습니다.',
  },
];

export const CAREERS = [
  {
    num: '01',
    title: '영상 편집자',
    desc: '유튜브, 방송, OTT 등 다양한 플랫폼의 영상 리듬과 서사를 완성하는 전문가',
    track: '영상 촬영·편집',
  },
  {
    num: '02',
    title: '크리에이터',
    desc: '직접 기획하고 촬영·편집하여 자신만의 채널과 팬덤을 이끄는 1인 미디어 창작자',
    track: '기획 · 제작 융합',
  },
  {
    num: '03',
    title: '그래픽 디자이너',
    desc: '포스터, 패키지, 캐릭터와 브랜드 비주얼을 감각적으로 구현하는 시각 디자이너',
    track: '그래픽·디자인',
  },
  {
    num: '04',
    title: '광고 디자이너',
    desc: '사람들의 마음을 움직이는 한 컷의 이미지와 카피로 캠페인을 설계하는 디자이너',
    track: '그래픽·디자인',
  },
  {
    num: '05',
    title: '방송·광고 제작 현장',
    desc: '촬영 감독, 조명 스태프, 프로덕션 PD 등 생동감 있는 미디어 현장의 실무진',
    track: '영상 촬영·편집',
  },
  {
    num: '06',
    title: '관련 학과 진학',
    desc: '미디어커뮤니케이션, 영상연출, 시각디자인 등 4년제·전문대학 관련 전공 심화 진학',
    track: '포트폴리오 전형',
  },
];

export const STUDIO_BOOTHS: StudioBooth[] = [
  {
    id: 'viewfinder',
    number: '01',
    shortTitle: '오프닝 뷰파인더',
    title: '3년 뒤, 여러분은 어떻게 성장할까요?',
    subtitle: '한 장의 그림, 한 편의 영상, 그리고 여러분만의 이야기.',
    category: 'intro',
    categoryLabel: '오프닝',
    visualType: 'viewfinder',
    pdfPageRef: 'PAGE 01',
    cameraMeta: '1/50 · F 2.8 · ISO 100',
    gridX: 1,
    gridY: 1,
    accentHex: '#63A4FF',
    summary:
      '카메라 뷰파인더 너머로 바라본 세상은 기록이자 창작의 시작입니다. 예산예화여자고등학교 미디어콘텐츠과에서 여러분의 상상이 첫 프레임이 됩니다.',
    highlights: [
      { label: '첫 프레임의 설렘', detail: '전공 경험이 없어도 기초부터 차근차근 배워 나만의 작품을 만듭니다.' },
      { label: '기록에서 창작으로', detail: '한 장의 그래픽과 한 편의 영상 속에 여러분만의 시선과 이야기를 담아냅니다.' },
    ],
    directorNote: '뷰파인더의 셔터를 누르는 순간, 3년 뒤 프로 크리에이터를 향한 첫 장면이 시작됩니다.',
  },
  {
    id: 'orientation',
    number: '02',
    shortTitle: '예비소집 안내',
    title: '2026 신입생 예비소집 — 상상을 콘텐츠로 만드는 곳',
    subtitle: '예산예화여자고등학교 미디어콘텐츠과에 오신 것을 환영합니다',
    category: 'intro',
    categoryLabel: '학과 소개',
    visualType: 'gate',
    pdfPageRef: 'PAGE 02',
    cameraMeta: '24MM · F 4.0 · 2026',
    gridX: 4,
    gridY: 1,
    accentHex: '#F2C97D',
    summary:
      '예산예화여자고등학교 미디어콘텐츠과는 기획부터 촬영, 편집, 디자인, 공개까지 콘텐츠가 세상에 나오는 전 과정을 실습 중심으로 배우는 학과입니다.',
    highlights: [
      { label: '학과 핵심 슬로건', detail: '상상을 콘텐츠로 만드는 곳 — 아이디어를 실제 작품으로 구현합니다.' },
      { label: '교육 방식', detail: '이론 암기보다 스튜디오 실습과 팀 프로젝트, 공모전 도전을 중심으로 수업합니다.' },
      { label: '신입생 환영 안내', detail: '교내 스튜디오 맵을 걸어다니며 12개 부스의 커리큘럼과 미션을 모두 체험해보세요.' },
    ],
    directorNote: '예산예화여고 정문을 지나 스튜디오에 들어선 신입생 여러분을 진심으로 환영합니다.',
  },
  {
    id: 'pipeline',
    number: '03',
    shortTitle: '5단계 제작 과정',
    title: '기획부터 공개까지 — 전 과정을 직접 경험합니다',
    subtitle: '아이디어가 콘텐츠가 되기까지, 5단계 스튜디오 파이프라인',
    category: 'curriculum',
    categoryLabel: '교육과정',
    visualType: 'pipeline',
    pdfPageRef: 'PAGE 03',
    cameraMeta: 'STEP 01-05 · RAW',
    gridX: 6,
    gridY: 1,
    accentHex: '#63A4FF',
    summary:
      '단순히 프로그램 기능만 익히지 않습니다. 기획, 촬영, 편집, 디자인, 공개에 이르는 실제 미디어 제작 파이프라인 전체를 직접 주도하며 완성도를 높입니다.',
    highlights: PIPELINE_STEPS.map((s) => ({
      label: `${s.step} ${s.name}`,
      detail: s.desc,
      tag: s.tools,
    })),
    directorNote: '다섯 단계를 모두 경험해보면 나에게 가장 잘 맞는 포지션이 자연스럽게 보입니다.',
  },
  {
    id: 'video-studio',
    number: '04',
    shortTitle: '영상 촬영·편집',
    title: '트랙 01 · 영상 촬영·편집 스튜디오',
    subtitle: '카메라와 조명을 다루고 편집과 색보정을 거쳐 방송, 영화, 광고 영상을 만듭니다.',
    category: 'curriculum',
    categoryLabel: '전공 트랙',
    visualType: 'video',
    pdfPageRef: 'PAGE 04-01',
    cameraMeta: '1/50 · 24FPS · LOG',
    gridX: 9,
    gridY: 1,
    accentHex: '#63A4FF',
    summary:
      '단편영화, 다큐멘터리, 홍보 영상과 광고까지! 촬영 장비와 조명 세팅부터 컷 편집, 모션 그래픽, 색보정(컬러 그레이딩)을 체계적으로 익힙니다.',
    highlights: [
      { label: '촬영 & 조명 실습', detail: '카메라 앵글과 동선 설계, 3점 조명 세팅으로 화면의 분위기를 연출합니다.' },
      { label: '편집 & 색보정', detail: '장면의 호흡을 살리는 컷 편집과 영화 같은 색감을 입히는 색보정을 배웁니다.' },
      { label: '장르별 프로젝트', detail: '방송·영화·광고·유튜브 등 다양한 포맷의 영상을 팀으로 제작합니다.' },
    ],
    directorNote: '컷 하나, 빛의 각도 하나가 영상의 감정을 바꾼다는 걸 직접 실습하며 깨닫게 됩니다.',
  },
  {
    id: 'design-atelier',
    number: '05',
    shortTitle: '그래픽·디자인',
    title: '트랙 02 · 그래픽·디자인 아틀리에',
    subtitle: '포스터와 광고, 브랜드와 캐릭터를 디자인합니다.',
    category: 'curriculum',
    categoryLabel: '전공 트랙',
    visualType: 'design',
    pdfPageRef: 'PAGE 04-02',
    cameraMeta: 'CMYK · 300DPI · VECTOR',
    gridX: 1,
    gridY: 3,
    accentHex: '#91C2FF',
    summary:
      '영상 제작과 함께 그래픽 디자인을 동시에 배우기 때문에, 영상의 썸네일·자막·아트디렉션부터 브랜드와 캐릭터까지 아우르는 융합 크리에이터로 성장합니다.',
    highlights: [
      { label: '포스터 & 광고 디자인', detail: '메시지를 단번에 전달하는 타이포그래피와 레이아웃 감각을 기릅니다.' },
      { label: '브랜드 & 캐릭터 개발', detail: '나만의 브랜드 아이덴티티(BI)와 개성 있는 캐릭터 굿즈를 직접 기획·디자인합니다.' },
      { label: '영상×디자인 시너지', detail: '두 분야를 연결할 줄 아는 다재다능한 크리에이터로 성장할 수 있습니다.' },
    ],
    directorNote: '영상만 아는 사람보다, 디자인까지 설계할 줄 아는 크리에이터가 현장에서 훨씬 강합니다.',
  },
  {
    id: 'roadmap',
    number: '06',
    shortTitle: '3년의 성장 로드맵',
    title: '3년의 성장 — 기초부터 완성까지, 단계별로 성장합니다',
    subtitle: '1학년 기초 다지기 · 2학년 심화 도전 · 3학년 포트폴리오 완성',
    category: 'curriculum',
    categoryLabel: '학년별 성장',
    visualType: 'roadmap',
    pdfPageRef: 'PAGE 05',
    cameraMeta: 'YEAR 01 → 02 → 03',
    gridX: 4,
    gridY: 3,
    accentHex: '#F2C97D',
    summary:
      '입학 당시 프로그램이 낯설어도 걱정하지 마세요. 1학년 기초 실습부터 2학년 자격증·공모전, 3학년 졸업작품과 진로 준비까지 3년 성장 사다리가 설계되어 있습니다.',
    highlights: ROADMAP_YEARS.map((y) => ({
      label: `${y.grade} · ${y.title}`,
      detail: y.items.join(' / '),
      tag: y.caption,
    })),
    directorNote: '한 학년씩 계단을 오르다 보면 어느새 두툼한 포트폴리오가 손에 쥐어져 있을 거예요.',
  },
  {
    id: 'certifications',
    number: '07',
    shortTitle: '국가기술자격증',
    title: '취득 가능한 국가기술자격증 — 실력을 증명으로 바꾸다',
    subtitle: '학교 수업과 방과후 특강으로 체계적으로 대비하는 실무 자격증',
    category: 'achievement',
    categoryLabel: '자격증',
    visualType: 'certifications',
    pdfPageRef: 'PAGE 06',
    cameraMeta: 'LICENSE · 03',
    gridX: 6,
    gridY: 3,
    accentHex: '#F2C97D',
    summary:
      '전공 수업 시간에 배우는 실무 도구들이 곧바로 국가공인 자격증 취득으로 이어집니다. 취업과 대학 진학 모두에서 강력한 경쟁력이 됩니다.',
    highlights: CERTIFICATIONS.map((c) => ({
      label: c.name,
      detail: c.desc,
      tag: `${c.issuer} · ${c.focus}`,
    })),
    directorNote: '실무 감각과 공식 자격증을 함께 갖추면 어떤 진로를 선택하든 든든한 무기가 됩니다.',
  },
  {
    id: 'awards',
    number: '08',
    shortTitle: '선배들의 수상 실적',
    title: '선배들의 공모전 및 대회 수상 내역',
    subtitle: '전국기능경기대회부터 단편영화제·광고·UCC 대회까지 빛나는 결과',
    category: 'achievement',
    categoryLabel: '수상 실적',
    visualType: 'awards',
    pdfPageRef: 'PAGE 07',
    cameraMeta: 'AWARDS · 04',
    gridX: 9,
    gridY: 3,
    accentHex: '#F2C97D',
    summary:
      '예산예화여고 미디어콘텐츠과 선배들은 전국 규모의 기능경기대회와 청소년 광고·영화·영상 공모전에서 해마다 뛰어난 성과를 거두고 있습니다.',
    highlights: AWARDS.map((a) => ({
      label: `${a.num} ${a.title} — ${a.prize}`,
      detail: a.note,
      tag: a.field,
    })),
    directorNote: '선배들이 걸어온 수상 무대의 다음 주인공은 바로 2026 신입생 여러분입니다.',
  },
  {
    id: 'careers',
    number: '09',
    shortTitle: '졸업 후 진로',
    title: '미디어콘텐츠과 졸업 후 다양한 진로 방향',
    subtitle: '좋아하는 것을 잘하는 일로, 잘하는 일을 직업으로',
    category: 'achievement',
    categoryLabel: '진로 나침반',
    visualType: 'careers',
    pdfPageRef: 'PAGE 08',
    cameraMeta: 'CAREER · 06',
    gridX: 1,
    gridY: 5,
    accentHex: '#63A4FF',
    summary:
      '취업과 진학 어느 길도 열려 있습니다. 영상 편집, 크리에이터, 그래픽·광고 디자인, 방송 제작 현장 취업은 물론 관련 대학 전공 진학까지 폭넓게 선택합니다.',
    highlights: CAREERS.map((c) => ({
      label: `${c.num} ${c.title}`,
      detail: c.desc,
      tag: c.track,
    })),
    directorNote: '내가 좋아하는 콘텐츠를 만드는 즐거움이 곧 나의 전문 직업과 미래로 연결됩니다.',
  },
  {
    id: 'pipeline-mission',
    number: '10',
    shortTitle: '5단계 제작 미션',
    title: '제작 파이프라인 챌린지 — 나도 오늘은 콘텐츠 감독',
    subtitle: '기획·촬영·편집·디자인·공개 5단계 스튜디오 미션을 해결하세요',
    category: 'interactive',
    categoryLabel: '체험 미션',
    visualType: 'mission',
    pdfPageRef: 'STUDIO LAB 01',
    cameraMeta: 'MISSION · 5 STAGES',
    gridX: 4,
    gridY: 5,
    accentHex: '#F2C97D',
    summary:
      '미디어콘텐츠과의 핵심 5단계 제작 과정을 퀴즈와 실전 상황 미션으로 직접 체험해보는 인터랙티브 챌린지 부스입니다.',
    highlights: [
      { label: '체험 내용', detail: '기획→촬영→편집→디자인→공개 순서로 5개의 스튜디오 과제를 풀어봅니다.' },
      { label: '완료 보상', detail: '모든 단계를 클리어하면 예비 미디어 디렉터 인증 스탬프를 획득합니다.' },
    ],
    directorNote: '현장에서 자주 마주치는 상황들을 풀다 보면 미디어 제작의 흐름이 한눈에 그려집니다.',
  },
  {
    id: 'aptitude-quiz',
    number: '11',
    shortTitle: '크리에이터 성향',
    title: '나는 어떤 크리에이터일까? 전공 성향 테스트',
    subtitle: '4가지 질문으로 알아보는 나의 미디어콘텐츠과 추천 트랙',
    category: 'interactive',
    categoryLabel: '적성 테스트',
    visualType: 'aptitude',
    pdfPageRef: 'STUDIO LAB 02',
    cameraMeta: 'TEST · 4 QUESTIONS',
    gridX: 6,
    gridY: 5,
    accentHex: '#91C2FF',
    summary:
      '나는 움직이는 장면과 사운드를 연출하는 타입일까, 한 장의 완벽한 비주얼과 브랜드를 디자인하는 타입일까? 나에게 맞는 트랙과 추천 진로를 확인해보세요.',
    highlights: [
      { label: '분석 트랙', detail: '영상 촬영·편집 PD / 그래픽·브랜드 디자이너 / 융합 멀티크리에이터 3유형' },
      { label: '맞춤 연결', detail: '추천 자격증, 도전해볼 공모전, 졸업 후 진로 방향을 함께 제안합니다.' },
    ],
    directorNote: '아직 어떤 분야가 맞을지 고민된다면 가볍게 4문항 테스트로 내 취향을 발견해보세요.',
  },
  {
    id: 'welcome-closing',
    number: '12',
    shortTitle: '신입생 환영 포토존',
    title: '다음 장면은, 여러분 차례.',
    subtitle: '예산예화여자고등학교 미디어콘텐츠과에 오신 것을 환영합니다',
    category: 'intro',
    categoryLabel: '엔딩 · Q&A',
    visualType: 'welcome',
    pdfPageRef: 'PAGE 09',
    cameraMeta: 'NEXT SCENE · YOU',
    gridX: 9,
    gridY: 5,
    accentHex: '#F2C97D',
    summary:
      '스튜디오 탐험을 마치며 신입생들이 가장 궁금해하는 질문(Q&A)과 스탬프 완주 인증 카드를 확인할 수 있는 엔딩 포토존입니다.',
    highlights: [
      { label: 'Q. 미리 다룰 줄 아는 프로그램이 없어도 괜찮나요?', detail: '네! 1학년 과정에서 카메라 기초와 프로그램 사용법부터 차근차근 시작합니다.' },
      { label: 'Q. 그림 실력이 뛰어나야 그래픽·디자인을 할 수 있나요?', detail: '손그림뿐 아니라 디지털 툴, 레이아웃, 색감, 아이디어 기획까지 폭넓게 배웁니다.' },
      { label: 'Q. 취업과 대학 진학 중 선택할 수 있나요?', detail: '네, 3학년 때 포트폴리오와 자격증을 바탕으로 취업과 관련 학과 진학을 모두 지원합니다.' },
    ],
    directorNote: '카메라 앞에 선 여러분의 새로운 3년, 그 멋진 다음 장면을 함께 만들어갑시다.',
  },
];

export interface PipelineMissionQuestion {
  stageNum: string;
  stageName: string;
  scenario: string;
  question: string;
  options: { label: string; isCorrect: boolean; feedback: string }[];
}

export const PIPELINE_MISSIONS: PipelineMissionQuestion[] = [
  {
    stageNum: '01',
    stageName: '기획',
    scenario: '학교 홍보 영상을 제작하라는 첫 프로젝트가 주어졌습니다.',
    question: '아이디어를 구체화하고 촬영 전 방향을 설계하기 위해 가장 먼저 해야 할 작업은 무엇일까요?',
    options: [
      {
        label: '핵심 메시지와 타깃을 정하고 스토리보드·기획서를 작성한다.',
        isCorrect: true,
        feedback: '정답입니다! 탄탄한 기획과 스토리보드가 있어야 촬영과 편집이 흔들리지 않습니다.',
      },
      {
        label: '아무 계획 없이 일단 카메라를 들고 운동장부터 뛰어다닌다.',
        isCorrect: false,
        feedback: '촬영 전에 어떤 장면을 왜 찍는지 기획 단계에서 먼저 설계해야 완성도가 높아집니다.',
      },
      {
        label: '배경음악부터 1시간 동안 고른 뒤 다른 일을 미룬다.',
        isCorrect: false,
        feedback: '음악 선정도 중요하지만 먼저 기획의 핵심 방향을 세우는 것이 우선입니다.',
      },
    ],
  },
  {
    stageNum: '02',
    stageName: '촬영',
    scenario: '인터뷰 촬영 현장에 도착했는데, 인물의 얼굴이 역광 때문에 어둡게 나옵니다.',
    question: '현장을 선명하게 담아 이야기를 만들기 위한 올바른 스튜디오 조치는?',
    options: [
      {
        label: '조명 위치와 반사판을 조정하고 노출(ISO·조리개)을 맞춰 다시 촬영한다.',
        isCorrect: true,
        feedback: '정확합니다! 현장에서 빛과 노출을 제대로 잡아야 후반 색보정도 살아납니다.',
      },
      {
        label: '어차피 안 보이니까 그냥 꺼진 화면 그대로 녹화 버튼을 누른다.',
        isCorrect: false,
        feedback: '현장 촬영에서 빛과 구도가 무너지면 편집만으로 복구하기 어렵습니다.',
      },
      {
        label: '카메라 렌즈 캡을 닫은 채 목소리만 녹음한다.',
        isCorrect: false,
        feedback: '영상 촬영에서는 시청각 조화가 핵심입니다. 조명과 프레이밍을 확인해보세요!',
      },
    ],
  },
  {
    stageNum: '03',
    stageName: '편집',
    scenario: '촬영된 30분 분량의 원본 클립들을 1분 30초 홍보 영상으로 다듬어야 합니다.',
    question: '장면을 다듬어 매끄러운 흐름을 완성하는 편집 단계의 핵심은?',
    options: [
      {
        label: '불필요한 구간을 컷 편집하고 리듬감 있는 전환과 색보정으로 분위기를 통일한다.',
        isCorrect: true,
        feedback: '완벽합니다! 컷의 호흡과 색보정 톤 통일이 영상의 몰입감을 결정합니다.',
      },
      {
        label: '원본 파일 30분을 아무 컷도 없이 이어 붙여 그대로 내보낸다.',
        isCorrect: false,
        feedback: '시청자의 집중력을 유지하려면 핵심 장면을 선별해 흐름을 다듬어야 합니다.',
      },
      {
        label: '영상의 모든 장면을 거꾸로 재생되도록 설정한다.',
        isCorrect: false,
        feedback: '특수 효과를 제외하면 이야기의 자연스러운 흐름이 가장 중요합니다.',
      },
    ],
  },
  {
    stageNum: '04',
    stageName: '디자인',
    scenario: '완성된 작품의 제목 타이틀, 포스터, 썸네일에 시각적 매력을 더할 차례입니다.',
    question: '시각적으로 표현해 작품의 가치를 더하는 디자인 단계에서 중요한 점은?',
    options: [
      {
        label: '영상의 콘셉트와 어울리는 서체, 컬러, 레이아웃으로 시선을 끄는 썸네일과 포스터를 만든다.',
        isCorrect: true,
        feedback: '그렇습니다! 영상과 그래픽이 한 팀처럼 호흡할 때 작품의 브랜드 가치가 올라갑니다.',
      },
      {
        label: '글자가 안 보일 정도로 배경과 똑같은 색으로 제목을 넣는다.',
        isCorrect: false,
        feedback: '가독성과 대비는 디자인의 기본입니다. 명확한 시각 위계를 세워보세요.',
      },
      {
        label: '서로 다른 글꼴 15가지를 한 포스터 안에 무작위로 섞어 쓴다.',
        isCorrect: false,
        feedback: '일관된 타이포그래피와 균형 잡힌 색 조합이 세련된 디자인을 만듭니다.',
      },
    ],
  },
  {
    stageNum: '05',
    stageName: '공개',
    scenario: '드디어 영상과 디자인 홍보물까지 모두 완성되었습니다!',
    question: '세상과 연결하며 작품을 공유하는 마지막 공개 단계로 가장 알맞은 것은?',
    options: [
      {
        label: '유튜브·공모전·포트폴리오 채널에 작품을 게시하고 시청자 피드백으로 다음 기획을 준비한다.',
        isCorrect: true,
        feedback: '축하합니다! 세상에 공개하고 소통할 때 비로소 하나의 콘텐츠가 완성됩니다.',
      },
      {
        label: '아무도 못 보게 USB에 넣어 서랍 깊숙이 숨겨둔다.',
        isCorrect: false,
        feedback: '좋은 작품은 세상과 만날 때 빛을 발합니다. 공모전과 채널에 과감히 도전해보세요!',
      },
      {
        label: '완성 기념으로 프로젝트 폴더 전체를 휴지통에 삭제한다.',
        isCorrect: false,
        feedback: '절대 안 돼요! 완성작은 여러분의 소중한 포트폴리오 자산이 됩니다.',
      },
    ],
  },
];

export interface AptitudeQuestion {
  id: string;
  question: string;
  options: {
    text: string;
    track: 'video' | 'design' | 'hybrid';
  }[];
}

export const APTITUDE_QUESTIONS: AptitudeQuestion[] = [
  {
    id: 'q1',
    question: '새로운 영화나 유튜브 영상을 볼 때 가장 먼저 눈에 들어오는 것은?',
    options: [
      { text: '카메라 앵글 전환과 빛의 분위기, 배경음악 타이밍', track: 'video' },
      { text: '타이틀 자막 디자인, 썸네일 색감, 포스터 구도', track: 'design' },
      { text: '콘텐츠 전체의 기획 의도와 스토리텔링 아이디어', track: 'hybrid' },
    ],
  },
  {
    id: 'q2',
    question: '학교 축제를 홍보해야 한다면 내가 맡고 싶은 역할은?',
    options: [
      { text: '현장 티저 영상을 촬영하고 박진감 있게 편집하기', track: 'video' },
      { text: '축제 포스터·리플릿과 귀여운 마스코트 캐릭터 그리기', track: 'design' },
      { text: '홍보 콘셉트를 기획하고 영상과 포스터가 어우러지게 총괄하기', track: 'hybrid' },
    ],
  },
  {
    id: 'q3',
    question: '3학년 졸업작품으로 꼭 완성해보고 싶은 프로젝트는?',
    options: [
      { text: '직접 연출하고 색보정까지 마친 한 편의 단편영화 또는 광고', track: 'video' },
      { text: '나만의 브랜드 로고, 패키지, 일러스트가 담긴 디자인 포트폴리오북', track: 'design' },
      { text: '유튜브 채널 브이로그·숏폼 시리즈와 굿즈를 결합한 종합 프로젝트', track: 'hybrid' },
    ],
  },
  {
    id: 'q4',
    question: '작업할 때 가장 즐거움을 느끼는 순간은?',
    options: [
      { text: '음악 비트에 딱 맞춰 컷이 전환되고 장면이 살아날 때', track: 'video' },
      { text: '색상과 글꼴이 조화롭게 배치되어 이미지가 완성될 때', track: 'design' },
      { text: '머릿속의 막연한 상상이 기획서와 실제 작품으로 완성되어 공유될 때', track: 'hybrid' },
    ],
  },
];

export const APTITUDE_RESULTS = {
  video: {
    badge: '영상 촬영·편집 디렉터형',
    headline: '현장의 빛과 호흡을 다루는 영상 크리에이터',
    description:
      '움직이는 장면, 카메라 앵글, 편집 리듬과 색감에 감각이 뛰어난 타입입니다. 미디어콘텐츠과의 영상 촬영·편집 트랙에서 단편영화제와 UCC·광고 영상 제작의 주인공이 될 수 있어요.',
    recommendedTrack: '01 영상 촬영·편집 트랙 집중 추천',
    recommendedCert: '멀티미디어콘텐츠제작전문가 · 촬영/편집 실무',
    recommendedCareer: '영상 편집자 · 방송·광고 제작 현장 PD/촬영감독',
  },
  design: {
    badge: '그래픽·브랜드 디자이너형',
    headline: '시선을 사로잡는 비주얼과 브랜드의 설계자',
    description:
      '색채 조화, 타이포그래피, 캐릭터와 포스터 구성에 높은 감각을 지닌 타입입니다. 그래픽·디자인 트랙에서 GTQ·컴퓨터그래픽스운용기능사 자격증을 취득하고 광고·디자인 공모전에 도전해보세요.',
    recommendedTrack: '02 그래픽·디자인 트랙 집중 추천',
    recommendedCert: '컴퓨터그래픽스운용기능사 · GTQ (그래픽기술자격)',
    recommendedCareer: '그래픽 디자이너 · 광고 디자이너 · 브랜드/캐릭터 디자이너',
  },
  hybrid: {
    badge: '융합 콘텐츠 멀티 크리에이터형',
    headline: '기획부터 영상·디자인·공개까지 이끄는 올라운더',
    description:
      '아이디어를 설계하고 영상과 그래픽 두 영역을 자연스럽게 연결하는 융합형 인재입니다. 예산예화여고 미디어콘텐츠과가 지향하는 크리에이터 모델 그 자체로, 나만의 채널과 종합 포트폴리오를 완성할 수 있습니다.',
    recommendedTrack: '01 영상 + 02 디자인 융합 커리큘럼 추천',
    recommendedCert: '컴퓨터그래픽스운용기능사 + 멀티미디어콘텐츠제작전문가',
    recommendedCareer: '크리에이터 · 콘텐츠 기획자 · 관련 학과 진학',
  },
};
