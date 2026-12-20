const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
const q = $('#q');
const langSwitcher = $('#langSwitcher');
const quick = $('#quick');
const chips = $('#chips');
const grid = $('#grid');
const title = $('#title');
const count = $('#count');
const intro = $('#intro');
const modal = $('#modal');
const detail = $('#detail');
const vipModal = $('#vipModal');
const vipInput = $('#vipCode');
const vipMessage = $('#vipMessage');
const VERSION = 'nice_showroom_20261220_2';

const PRODUCT_OVERRIDES_20261002 = {
  'T056': {
    name: '옐로우 진주버튼 벨트 플리츠 미니원피스',
    storeName: '옐로우 진주버튼 벨트 플리츠 미니원피스',
    productName: '옐로우 진주버튼 벨트 플리츠 미니원피스',
    category: 'MINI', length: '미니', fit: '플레어핏', color: '옐로우', variantColor: '옐로우',
    mainCopy: '옐로우 컬러에 진주버튼과 벨트, 플리츠 디테일이 돋보이는 미니원피스입니다.',
    desc: '화사한 옐로우 컬러에 진주버튼과 벨트 디테일을 더한 플리츠 미니원피스입니다. 상체는 단정하게 잡아주고 스커트는 자연스럽게 퍼져 발랄하면서도 여성스러운 분위기를 연출합니다.',
    description: '화사한 옐로우 컬러에 진주버튼과 벨트 디테일을 더한 플리츠 미니원피스입니다. 상체는 단정하게 잡아주고 스커트는 자연스럽게 퍼져 발랄하면서도 여성스러운 분위기를 연출합니다.',
    points: ['진주버튼','벨트','플리츠','미니원피스'],
    whyYoullLoveIt: ['진주버튼','벨트','플리츠','미니원피스'],
    tags: ['NEW','8월신상','신상','NEW ARRIVAL','9월9일신상','티아라신상','티아라','원피스','미니원피스','플리츠','진주버튼','벨트','파티룩','방송룩','데이트룩','클럽룩','옐로우','T056'],
    styleTags: ['옐로우','티아라','9월9일신상','미니','플레어핏','원피스','진주버튼','벨트','플리츠'],
    searchKeywords: ['T056','옐로우 진주버튼 벨트 플리츠 미니원피스','원피스','미니원피스','플리츠','진주버튼','벨트','옐로우','파티룩','방송룩','데이트룩','클럽룩']
  },
  'T057': {
    name: '핑크 진주버튼 벨트 플리츠 미니원피스',
    storeName: '핑크 진주버튼 벨트 플리츠 미니원피스',
    productName: '핑크 진주버튼 벨트 플리츠 미니원피스',
    category: 'MINI', length: '미니', fit: '플레어핏', color: '핑크', variantColor: '핑크',
    mainCopy: '핑크 컬러에 진주버튼과 벨트, 플리츠 디테일이 돋보이는 미니원피스입니다.',
    desc: '사랑스러운 핑크 컬러에 진주버튼과 벨트 디테일을 더한 플리츠 미니원피스입니다. 허리선을 깔끔하게 잡아주고 플리츠 스커트가 자연스럽게 퍼져 여성스럽고 발랄한 실루엣을 연출합니다.',
    description: '사랑스러운 핑크 컬러에 진주버튼과 벨트 디테일을 더한 플리츠 미니원피스입니다. 허리선을 깔끔하게 잡아주고 플리츠 스커트가 자연스럽게 퍼져 여성스럽고 발랄한 실루엣을 연출합니다.',
    points: ['진주버튼','벨트','플리츠','미니원피스'],
    whyYoullLoveIt: ['진주버튼','벨트','플리츠','미니원피스'],
    tags: ['NEW','8월신상','신상','NEW ARRIVAL','9월9일신상','티아라신상','티아라','원피스','미니원피스','플리츠','진주버튼','벨트','파티룩','방송룩','데이트룩','클럽룩','핑크','T057'],
    styleTags: ['핑크','티아라','9월9일신상','미니','플레어핏','원피스','진주버튼','벨트','플리츠'],
    searchKeywords: ['T057','핑크 진주버튼 벨트 플리츠 미니원피스','원피스','미니원피스','플리츠','진주버튼','벨트','핑크','파티룩','방송룩','데이트룩','클럽룩']
  },
  'T058': {
    name: '아이보리 진주버튼 벨트 플리츠 미니원피스',
    storeName: '아이보리 진주버튼 벨트 플리츠 미니원피스',
    productName: '아이보리 진주버튼 벨트 플리츠 미니원피스',
    category: 'MINI', length: '미니', fit: '플레어핏', color: '아이보리', variantColor: '아이보리',
    mainCopy: '아이보리 컬러에 진주버튼과 벨트, 플리츠 디테일이 돋보이는 미니원피스입니다.',
    desc: '깔끔한 아이보리 컬러에 진주버튼과 벨트 디테일을 더한 플리츠 미니원피스입니다. 단정한 상체 라인과 자연스럽게 퍼지는 플리츠 스커트가 어우러져 밝고 여성스러운 분위기를 연출합니다.',
    description: '깔끔한 아이보리 컬러에 진주버튼과 벨트 디테일을 더한 플리츠 미니원피스입니다. 단정한 상체 라인과 자연스럽게 퍼지는 플리츠 스커트가 어우러져 밝고 여성스러운 분위기를 연출합니다.',
    points: ['진주버튼','벨트','플리츠','미니원피스'],
    whyYoullLoveIt: ['진주버튼','벨트','플리츠','미니원피스'],
    tags: ['NEW','8월신상','신상','NEW ARRIVAL','9월9일신상','티아라신상','티아라','원피스','미니원피스','플리츠','진주버튼','벨트','파티룩','방송룩','데이트룩','모임룩','아이보리','T058'],
    styleTags: ['아이보리','티아라','9월9일신상','미니','플레어핏','원피스','진주버튼','벨트','플리츠'],
    searchKeywords: ['T058','아이보리 진주버튼 벨트 플리츠 미니원피스','원피스','미니원피스','플리츠','진주버튼','벨트','아이보리','파티룩','방송룩','데이트룩','모임룩']
  },
  'T059': {
    name: '블랙 진주버튼 벨트 플리츠 미니원피스',
    storeName: '블랙 진주버튼 벨트 플리츠 미니원피스',
    productName: '블랙 진주버튼 벨트 플리츠 미니원피스',
    category: 'MINI', length: '미니', fit: '플레어핏', color: '블랙', variantColor: '블랙',
    mainCopy: '블랙 컬러에 진주버튼과 벨트, 플리츠 디테일이 돋보이는 미니원피스입니다.',
    desc: '세련된 블랙 컬러에 진주버튼과 벨트 디테일을 더한 플리츠 미니원피스입니다. 상체 라인을 깔끔하게 잡아주고 플리츠 스커트가 자연스럽게 퍼져 단정하면서도 글램한 분위기를 연출합니다.',
    description: '세련된 블랙 컬러에 진주버튼과 벨트 디테일을 더한 플리츠 미니원피스입니다. 상체 라인을 깔끔하게 잡아주고 플리츠 스커트가 자연스럽게 퍼져 단정하면서도 글램한 분위기를 연출합니다.',
    points: ['진주버튼','벨트','플리츠','미니원피스'],
    whyYoullLoveIt: ['진주버튼','벨트','플리츠','미니원피스'],
    tags: ['NEW','8월신상','신상','NEW ARRIVAL','9월9일신상','티아라신상','티아라','원피스','미니원피스','플리츠','진주버튼','벨트','파티룩','방송룩','데이트룩','클럽룩','블랙','T059'],
    styleTags: ['블랙','티아라','9월9일신상','미니','플레어핏','원피스','진주버튼','벨트','플리츠'],
    searchKeywords: ['T059','블랙 진주버튼 벨트 플리츠 미니원피스','원피스','미니원피스','플리츠','진주버튼','벨트','블랙','파티룩','방송룩','데이트룩','클럽룩']
  },
  'SIL-ABO2': { price: 135000 },
  'N260239': { price: 92000, componentPriceText: '구성별 가격: 상의 29,000원 / 하의 63,000원' },
  'N260237': { price: 135000 },
  'N260238': { price: 135000 },
  'N260236': { price: 149000, componentPriceText: '구성별 가격: 상의 77,000원 / 하의 72,000원' },
  'N260235': { price: 149000, componentPriceText: '구성별 가격: 상의 77,000원 / 하의 72,000원' },
  'S92902W': { price: 136000, componentPriceText: '구성별 가격: 상의 68,000원 / 하의 68,000원' },
  'S92902B': { price: 136000, componentPriceText: '구성별 가격: 상의 68,000원 / 하의 68,000원' },
  'S997': {
    name: '핑크 슬림 셔링 롱원피스',
    storeName: '핑크 슬림 셔링 롱원피스',
    productName: '핑크 슬림 셔링 롱원피스',
    mainCopy: '은은한 핑크 컬러와 슬림한 라인, 사선 셔링 디테일이 돋보이는 롱원피스입니다.',
    desc: '은은한 핑크 컬러와 사선 셔링이 바디라인을 여성스럽게 살려주며, 슬림하게 떨어지는 롱 실루엣으로 파티, 행사, 촬영, 특별한 모임에 추천드립니다.',
    description: '은은한 핑크 컬러와 사선 셔링이 바디라인을 여성스럽게 살려주며, 슬림하게 떨어지는 롱 실루엣으로 파티, 행사, 촬영, 특별한 모임에 추천드립니다.',
    points: ['은은한 핑크 컬러와 슬림한 라인, 사선 셔링 디테일이 돋보이는 롱원피스입니다.', '상품번호와 함께 문의해 주시면 재고·사이즈·피팅 가능 여부를 빠르게 안내해드립니다.'],
    whyYoullLoveIt: '은은한 핑크 컬러와 슬림한 라인, 사선 셔링 디테일이 돋보이는 롱원피스입니다.',
    recommend: '은은한 핑크 컬러와 사선 셔링이 바디라인을 여성스럽게 살려줍니다.',
    tags: ['NEW','8월신상','신상','NEW ARRIVAL','9월9일신상','임마누엘신상','임마누엘','롱원피스','셔링','파티룩','방송룩','데이트룩','클럽룩','핑크','S997'],
    searchKeywords: ['NEW','8월신상','신상','NEW ARRIVAL','9월9일신상','임마누엘신상','임마누엘','롱원피스','셔링','슬림핏','파티룩','방송룩','데이트룩','클럽룩','핑크','S997','핑크 슬림 셔링 롱원피스']
  },
  'S998': {
    name: '블루 슬림 셔링 롱원피스',
    storeName: '블루 슬림 셔링 롱원피스',
    productName: '블루 슬림 셔링 롱원피스',
    mainCopy: '선명한 블루 컬러와 슬림한 바디라인이 돋보이는 셔링 롱원피스입니다.',
    desc: '상체부터 밑단까지 길게 떨어지는 슬림한 라인이 몸매를 세련되게 잡아줍니다. 시원한 컬러감과 깔끔한 롱 실루엣으로 파티룩, 무대룩, 촬영룩에 추천드립니다.',
    description: '상체부터 밑단까지 길게 떨어지는 슬림한 라인이 몸매를 세련되게 잡아줍니다. 시원한 컬러감과 깔끔한 롱 실루엣으로 파티룩, 무대룩, 촬영룩에 추천드립니다.',
    points: ['선명한 블루 컬러와 슬림한 바디라인이 돋보이는 셔링 롱원피스입니다.', '상품번호와 함께 문의해 주시면 재고·사이즈·피팅 가능 여부를 빠르게 안내해드립니다.'],
    whyYoullLoveIt: '선명한 블루 컬러와 슬림한 바디라인이 돋보이는 셔링 롱원피스입니다.',
    recommend: '선명한 블루 컬러와 슬림한 바디라인이 세련된 분위기를 살려줍니다.',
    tags: ['NEW','8월신상','신상','NEW ARRIVAL','9월9일신상','임마누엘신상','임마누엘','롱원피스','셔링','파티룩','방송룩','데이트룩','클럽룩','촬영룩','무대룩','블루','S998'],
    searchKeywords: ['NEW','8월신상','신상','NEW ARRIVAL','9월9일신상','임마누엘신상','임마누엘','롱원피스','셔링','슬림핏','파티룩','방송룩','데이트룩','클럽룩','촬영룩','무대룩','블루','S998','블루 슬림 셔링 롱원피스']
  },
  'S961': {
    name: '핑크 화이트꼬임 오프숄더 미니원피스',
    storeName: '핑크 화이트꼬임 오프숄더 미니원피스',
    productName: '핑크 화이트꼬임 오프숄더 미니원피스',
    fit: '오프숄더 / 화이트 꼬임 배색 / 슬림핏',
    color: '핑크/화이트',
    variantColor: '핑크/화이트',
    mainCopy: '화이트 꼬임 배색과 오프숄더 라인이 돋보이는 핑크 슬림 미니원피스',
    desc: '핑크 바디에 화이트 꼬임 배색이 포인트가 되는 오프숄더 미니원피스입니다. 슬림하게 떨어지는 실루엣으로 파티룩, 클럽룩, 방송룩처럼 선명한 포인트가 필요한 스타일링에 활용하기 좋습니다.',
    description: '핑크 바디에 화이트 꼬임 배색이 포인트가 되는 오프숄더 미니원피스입니다. 슬림하게 떨어지는 실루엣으로 파티룩, 클럽룩, 방송룩처럼 선명한 포인트가 필요한 스타일링에 활용하기 좋습니다.',
    points: ['오프숄더', '화이트배색', '꼬임', '슬림핏'],
    whyYoullLoveIt: ['오프숄더', '화이트배색', '꼬임', '슬림핏'],
    tags: ['NEW','8월신상','8월16일신상','신상','미니원피스','MINI','핑크','핑크/화이트','그레이스','파티룩','클럽룩','방송룩','오프숄더','화이트배색','꼬임','슬림핏','글램룩','실사등록','S/M/L','캡내장','뒷지퍼','폴리혼방','실측정보반영','착용정보반영','제품정보캡처반영'],
    styleTags: ['핑크/화이트','오프숄더','화이트배색','꼬임','슬림핏','미니원피스'],
    searchKeywords: ['S961','핑크 화이트꼬임 오프숄더 미니원피스','핑크','핑크/화이트','오프숄더','화이트배색','꼬임','슬림핏','미니원피스','파티룩','클럽룩','방송룩']
  }
};
const PRODUCT_REVIEW_OVERRIDES_20261005 = Object.fromEntries([{"c":"ANC-5018","cat":"MINI","l":"미니","f":"머메이드 / 슬림핏","co":"블랙","x":"머메이드치마"},{"c":"JES-312","cat":"MINI","l":"미니","f":"머메이드 / 슬림핏","co":"블랙","x":"머메이드치마"},{"c":"JES-319","cat":"MINI","l":"미니","f":"머메이드 / 슬림핏","co":"핑크","x":"머메이드치마"},{"c":"N260047","cat":"LONG","l":"롱","co":"화이트","x":"롱드레스, 탑&오프숄더, 화이트, 스커트 시스루 아이템"},{"c":"N260048","cat":"LONG","l":"롱","f":"A라인","co":"블랙","x":"롱드레스, 탑&오프숄더, 블랙, 스커트 시스루 아이템"},{"c":"N260057","cat":"MINI","l":"미니","co":"민트","x":"오프숄더, 끈나시 원피스,플리츠주름, 리본포인트, 민트"},{"c":"N260058","cat":"MINI","l":"미니","co":"블랙","x":"오프숄더, 끈나시 원피스,플리츠주름, 리본포인트, 블랙"},{"c":"N260085","cat":"MIDI","l":"미디","f":"브이넥 / 슬림핏","co":"아이보리","x":"민소매, 아이보리, 미디원피스, 슬림핏, v넥"},{"c":"N260086","cat":"MIDI","l":"미디","f":"브이넥 / 슬림핏","co":"핑크","x":"민소매, 핑크, 미디원피스, 슬림핏, v넥"},{"c":"N260111","cat":"BLOUSE","f":"카라 / 슬림핏","co":"화이트/블랙"},{"c":"N260116","cat":"TOP","co":"아이보리/블랙"},{"c":"N260161","cat":"LONG","l":"롱","f":"홀터넥 / 슬림핏","co":"핑크"},{"c":"N260162","cat":"LONG","l":"롱","f":"홀터넥 / 슬림핏","co":"그레이"},{"c":"N260186","cat":"LONG","l":"롱","f":"오프숄더 / 끈나시 / 슬림핏","co":"아이보리"},{"c":"N260237","cat":"MIDI","l":"미디","f":"오프숄더 / 끈나시 / 머메이드 / 슬림핏","co":"아이보리"},{"c":"N260238","cat":"MIDI","l":"미디","f":"오프숄더 / 끈나시 / 머메이드 / 슬림핏","co":"핑크"},{"c":"P019","cat":"LONG","n":"셀린 타이넥 드레이프 롱드레스","l":"롱","f":"타이넥 / 드레이프 / 슬림핏","co":"크림베이지 / 실버그레이 / 블랙","rm":["홀터넥","머메이드","오프숄더","끈나시"]},{"c":"P021","cat":"LONG","l":"롱","f":"탑&오프숄더 / 셔링 / 슬림핏","co":"크림베이지 / 블랙"},{"c":"P029","cat":"LONG","n":"엘린 숄리본 튤레이어드 롱원피스","l":"롱","f":"라운드넥 / 숄리본포인트 / 튤레이어드","co":"아이보리"},{"c":"S961","cat":"MINI","n":"핑크 화이트꼬임 오프숄더 미니원피스","l":"미니","f":"오프숄더 / 배색 / A라인","co":"핑크/화이트","x":"S962와 같은디자인 다른컬러","rm":["원숄더","슬림핏"]},{"c":"S997","cat":"LONG","n":"핑크 숄체인 슬림셔링 롱원피스","l":"롱","f":"어깨체인 / U넥 / 민소매 / 슬림핏","co":"핑크","rm":["원숄더","머메이드"]},{"c":"S998","cat":"LONG","n":"블루 숄체인 슬림셔링 롱원피스","l":"롱","f":"어깨체인 / U넥 / 민소매 / 슬림핏","co":"블루","rm":["원숄더","머메이드"]},{"c":"T011","cat":"MIDI","n":"화이트 진주라운드넥 슬림 머메이드 미디원피스","l":"미디","f":"진주라운드넥 / 머메이드 / 슬림핏","co":"화이트"},{"c":"T012","cat":"MIDI","n":"블랙 진주라운드넥 슬림 머메이드 미디원피스","l":"미디","f":"진주라운드넥 / 머메이드 / 슬림핏","co":"블랙"},{"c":"T128","cat":"TWO_PIECE","l":"미디","f":"오프숄더 / 머메이드","co":"화이트"},{"c":"T129","cat":"TWO_PIECE","l":"미디","f":"오프숄더 / 머메이드","co":"핑크"},{"c":"T130","cat":"TWO_PIECE","n":"블랙 오프숄더 러플 머메이드 투피스","l":"미디","f":"오프숄더 / 머메이드","co":"블랙","rm":["시스루"]},{"c":"TIA-S759","cat":"TOP","n":"골지셔링 슬리브리스 니트탑","co":"아이보리/핑크/엘로우/소라","x":"슬리브리스, 니트탑, 골지셔링"},{"c":"ANC-5028","cat":"MIDI","l":"미디","f":"U넥 / 슬림핏 / 긴소매","co":"블랙"},{"c":"ANC-5059","cat":"MIDI","l":"미디","f":"U넥 / 슬림핏 / 7부소매","co":"블랙"},{"c":"ANC-5061","cat":"MINI","l":"미니","f":"V넥 / 슬림핏 / 7부소매","co":"와인"},{"c":"ANC-5073","cat":"MINI","l":"미니","f":"U넥 / 슬림핏 / 7부소매 / 셔링","co":"딥그린"},{"c":"SUN-S793","cat":"MINI","l":"미니","f":"홀터넥 / 하의시스루 / 셔링","co":"아이보리"},{"c":"SUN-S794","cat":"MINI","l":"미니","f":"홀터넥 / 하의시스루 / 셔링","co":"블랙"},{"c":"T083","cat":"MIDI","l":"미디","f":"홀터넥 / 슬림핏","co":"화이트"},{"c":"T084","cat":"MIDI","l":"미디","f":"홀터넥 / 슬림핏","co":"스카이블루, 민트"},{"c":"T085","cat":"MIDI","l":"미디","f":"홀터넥 / 슬림핏","co":"블랙"},{"c":"T091","cat":"MIDI","l":"미디","f":"오프숄더 / 보석끈나시 / 슬림핏","co":"와인"},{"c":"T092","cat":"MIDI","l":"미디","f":"오프숄더 / 보석끈나시 / 슬림핏","co":"블랙"},{"c":"T093","cat":"MIDI","l":"미디","f":"오프숄더 / 끈나시 / 가슴리본","co":"핑크"},{"c":"T094","cat":"MIDI","l":"미디","f":"오프숄더 / 끈나시 / 가슴리본","co":"블랙"},{"c":"T105","cat":"MIDI","l":"미디","f":"오프숄더 / 슬림핏","co":"화이트"},{"c":"T106","cat":"MIDI","l":"미디","f":"오프숄더 / 슬림핏","co":"와인"},{"c":"T107","cat":"MIDI","l":"미디","f":"오프숄더 / 슬림핏","co":"블랙"},{"c":"T111","cat":"MIDI","l":"미디","f":"원숄더 / 슬림핏","co":"화이트"},{"c":"T112","cat":"MIDI","l":"미디","f":"원숄더 / 슬림핏","co":"핑크"},{"c":"T113","cat":"MIDI","l":"미디","f":"원숄더 / 슬림핏","co":"네이비"},{"c":"T117-ALT","cat":"MIDI","l":"미디","f":"오프숄더 / 끈나시 / 언발런스","co":"브라운"},{"c":"T118","cat":"MIDI","l":"미디","f":"오프숄더 / 끈나시 / 언발런스","co":"아이보리"},{"c":"T119","cat":"MIDI","l":"미디","f":"오프숄더 / 끈나시 / 언발런스","co":"블랙"},{"c":"T122","cat":"MIDI","l":"미디","f":"오프숄더 / 끈나시","co":"화이트"},{"c":"T123","cat":"MIDI","l":"미디","f":"오프숄더 / 끈나시","co":"핑크"},{"c":"T124","cat":"MIDI","l":"미디","f":"오프숄더 / 끈나시","co":"블랙"},{"c":"T125","cat":"LONG","n":"베이지 체인숄더 코르셋라인 롱드레스","l":"롱","f":"오프숄더 / 체인숄더 / 슬림핏","co":"베이지"},{"c":"T126","cat":"LONG","n":"핑크 체인숄더 코르셋라인 롱드레스","l":"롱","f":"오프숄더 / 체인숄더 / 슬림핏","co":"핑크"},{"c":"T127","cat":"LONG","n":"딥블루 체인숄더 코르셋라인 롱드레스","l":"롱","f":"오프숄더 / 체인숄더 / 슬림핏","co":"딥블루"},{"c":"T135","cat":"LONG","l":"롱","f":"오프숄더 / 끈나시 / 언발런스","co":"모카"},{"c":"T136","cat":"LONG","l":"롱","f":"오프숄더 / 끈나시 / 언발런스","co":"딥그린"},{"c":"T177","cat":"MIDI","l":"미디","f":"라운드넥 / 시스루 / 슬림핏","co":"아이보리"},{"c":"T178","cat":"MIDI","l":"미디","f":"라운드넥 / 시스루 / 슬림핏","co":"블랙"}] .map(x => [x.c, x]));

const SILHOUETTE_PRODUCT_INFO_20261003 = {
  'SIL001': {
    size: '55(S) / 66(M) / 77(L)', sizeInfo: '55(S) / 66(M) / 77(L)', fabric: '새틴', material: '새틴',
    stretch: '있음', cap: '있음', lining: '있음', see: '없음', thickness: '보통', zipper: '뒷지퍼',
    sizeTables: [{ title: '사이즈 정보', columns: ['사이즈','총길이','소매길이','가슴단면','허리단면','힙단면'], rows: [
      {'사이즈':'55(S)','총길이':'137','소매길이':'-','가슴단면':'38','허리단면':'32','힙단면':'55'},
      {'사이즈':'66(M)','총길이':'137','소매길이':'-','가슴단면':'40.5','허리단면':'34.5','힙단면':'57.5'},
      {'사이즈':'77(L)','총길이':'137','소매길이':'-','가슴단면':'43','허리단면':'37','힙단면':'50'}
    ]}],
    wearTables: [{ title: '착용 정보', items: {'소재':'새틴','신축성':'있음','캡여부':'있음','안감':'있음','비침':'없음','두께감':'보통','지퍼':'뒷지퍼'} }],
    designGroupId: 'SIL-001-002'
  },
  'SIL002': { sameProductInfo: 'SIL001', designGroupId: 'SIL-001-002' },
  'SIL-ABO2': {
    size: '55(S) / 66(M) / 77(L)', sizeInfo: '55(S) / 66(M) / 77(L)', fabric: '폴리혼방', material: '폴리혼방',
    stretch: '있음', cap: '있음', lining: '있음', see: '없음', thickness: '보통', zipper: '뒷지퍼',
    sizeTables: [{ title: '사이즈 정보', columns: ['사이즈','총길이','소매길이','가슴단면','허리단면','힙단면'], rows: [
      {'사이즈':'55(S)','총길이':'102','소매길이':'41','가슴단면':'40','허리단면':'31','힙단면':'40'},
      {'사이즈':'66(M)','총길이':'102','소매길이':'41','가슴단면':'42.5','허리단면':'33.5','힙단면':'42.5'},
      {'사이즈':'77(L)','총길이':'102','소매길이':'41','가슴단면':'45','허리단면':'36','힙단면':'45'}
    ]}],
    wearTables: [{ title: '착용 정보', items: {'소재':'폴리혼방','신축성':'있음','캡여부':'있음','안감':'있음','비침':'없음','두께감':'보통','지퍼':'뒷지퍼'} }]
  },
  'SIL-ANGEL-PINK': {
    size: 'FREE', sizeInfo: 'FREE', fabric: '폴리혼방', material: '폴리혼방',
    stretch: '없음', cap: '없음', lining: '있음', see: '있음', thickness: '보통', zipper: '없음',
    sizeTables: [{ title: '사이즈 정보', columns: ['사이즈','총길이','소매길이','가슴단면','허리단면','힙단면'], rows: [
      {'사이즈':'FREE','총길이':'82','소매길이':'59','가슴단면':'47','허리단면':'44','힙단면':'-'}
    ]}],
    wearTables: [{ title: '착용 정보', items: {'소재':'폴리혼방','신축성':'없음','캡여부':'없음','안감':'있음','비침':'있음','두께감':'보통','지퍼':'없음'} }],
    designGroupId: 'SIL-ANGEL', variantColor: '핑크'
  },
  'SIL-ANGEL-SORA': { sameProductInfo: 'SIL-ANGEL-PINK', designGroupId: 'SIL-ANGEL', variantColor: '소라' },
  'SIL-KYLIE-PINK': {
    size: '55(S) / 66(M) / 77(L)', sizeInfo: '55(S) / 66(M) / 77(L)', fabric: '쉬폰+새틴', material: '쉬폰+새틴',
    stretch: '약간', cap: '없음', lining: '있음', see: '없음', thickness: '보통', zipper: '앞지퍼 / 뒷지퍼',
    sizeTables: [
      { title: '상의', columns: ['사이즈','총길이','소매길이','가슴단면','허리단면','힙단면'], rows: [
        {'사이즈':'55(S)','총길이':'43','소매길이':'61','가슴단면':'42','허리단면':'32','힙단면':'-'},
        {'사이즈':'66(M)','총길이':'43','소매길이':'61','가슴단면':'44.5','허리단면':'34.5','힙단면':'-'},
        {'사이즈':'77(L)','총길이':'43','소매길이':'61','가슴단면':'47','허리단면':'37','힙단면':'-'}
      ]},
      { title: '스커트', columns: ['사이즈','총길이','소매길이','가슴단면','허리단면','힙단면'], rows: [
        {'사이즈':'55(S)','총길이':'40','소매길이':'-','가슴단면':'-','허리단면':'33','힙단면':'44'},
        {'사이즈':'66(M)','총길이':'40','소매길이':'-','가슴단면':'-','허리단면':'35.5','힙단면':'46.5'},
        {'사이즈':'77(L)','총길이':'40','소매길이':'-','가슴단면':'-','허리단면':'38','힙단면':'49'}
      ]}
    ],
    wearTables: [
      { title: '상의 착용 정보', items: {'소재':'쉬폰+새틴','신축성':'약간','캡여부':'없음','안감':'없음','비침':'없음','두께감':'보통','지퍼':'앞지퍼'} },
      { title: '스커트 착용 정보', items: {'소재':'새틴','신축성':'약간','안감':'있음','비침':'없음','두께감':'보통','지퍼':'뒷지퍼'} }
    ],
    designGroupId: 'SIL-KYLIE', variantColor: '핑크'
  },
  'SIL-KYLIE-IVORY': { sameProductInfo: 'SIL-KYLIE-PINK', designGroupId: 'SIL-KYLIE', variantColor: '아이보리' },
  'SIL-LAVIEN': {
    size: '55(S) / 66(M) / 77(L)', sizeInfo: '55(S) / 66(M) / 77(L)', fabric: '폴리혼방 / 새틴', material: '폴리혼방 / 새틴',
    stretch: '약간', cap: '없음', lining: '있음', see: '없음', thickness: '보통', zipper: '뒷지퍼',
    sizeTables: [
      { title: '상의', columns: ['사이즈','총길이','소매길이','가슴단면','허리단면','힙단면'], rows: [
        {'사이즈':'55(S)','총길이':'54','소매길이':'61','가슴단면':'46','허리단면':'40','힙단면':'-'},
        {'사이즈':'66(M)','총길이':'54','소매길이':'61','가슴단면':'48.5','허리단면':'42.5','힙단면':'-'},
        {'사이즈':'77(L)','총길이':'54','소매길이':'61','가슴단면':'51','허리단면':'45','힙단면':'-'}
      ]},
      { title: '스커트', columns: ['사이즈','총길이','소매길이','가슴단면','허리단면','힙단면'], rows: [
        {'사이즈':'55(S)','총길이':'38','소매길이':'-','가슴단면':'-','허리단면':'31','힙단면':'-'},
        {'사이즈':'66(M)','총길이':'38','소매길이':'-','가슴단면':'-','허리단면':'33.5','힙단면':'-'},
        {'사이즈':'77(L)','총길이':'38','소매길이':'-','가슴단면':'-','허리단면':'36','힙단면':'-'}
      ]}
    ],
    wearTables: [
      { title: '상의 착용 정보', items: {'소재':'폴리혼방','신축성':'없음','캡여부':'없음','안감':'없음','비침':'있음','두께감':'보통','지퍼':'없음'} },
      { title: '스커트 착용 정보', items: {'소재':'새틴','신축성':'약간','안감':'있음','비침':'없음','두께감':'보통','지퍼':'뒷지퍼'} }
    ]
  },
  '마리포사SK-크림': {
    size: '55(S) / 66(M) / 77(L)', sizeInfo: '55(S) / 66(M) / 77(L)', fabric: '폴리혼방', material: '폴리혼방',
    stretch: '없음', lining: '있음', see: '없음', thickness: '보통', zipper: '뒷지퍼',
    sizeTables: [{ title: '스커트', columns: ['사이즈','총길이','소매길이','가슴단면','허리단면','힙단면'], rows: [
      {'사이즈':'55(S)','총길이':'뒤74-앞77','소매길이':'-','가슴단면':'-','허리단면':'32','힙단면':'50'},
      {'사이즈':'66(M)','총길이':'뒤74-앞77','소매길이':'-','가슴단면':'-','허리단면':'34.5','힙단면':'52.5'},
      {'사이즈':'77(L)','총길이':'뒤74-앞77','소매길이':'-','가슴단면':'-','허리단면':'37','힙단면':'55'}
    ]}],
    wearTables: [{ title: '스커트 착용 정보', items: {'소재':'폴리혼방','신축성':'없음','안감':'있음','비침':'없음','두께감':'보통','지퍼':'뒷지퍼'} }],
    designGroupId: 'SIL-MARIPOSA-SK', variantColor: '크림'
  },
  '마리포사SK-핑크': { sameProductInfo: '마리포사SK-크림', designGroupId: 'SIL-MARIPOSA-SK', variantColor: '핑크' },
  '시스템BL-블랙': {
    size: 'FREE', sizeInfo: 'FREE', fabric: '폴리혼방', material: '폴리혼방',
    stretch: '없음', cap: '없음', lining: '없음', see: '있음', thickness: '보통', zipper: '없음',
    sizeTables: [{ title: '사이즈 정보', columns: ['사이즈','총길이','소매길이','가슴단면','허리단면','힙단면'], rows: [
      {'사이즈':'FREE','총길이':'58','소매길이':'-','가슴단면':'45','허리단면':'45','힙단면':'-'}
    ]}],
    wearTables: [{ title: '착용 정보', items: {'소재':'폴리혼방','신축성':'없음','캡여부':'없음','안감':'없음','비침':'있음','두께감':'보통','지퍼':'없음'} }]
  }
};

function resolveSilhouetteProductInfo(code) {
  const direct = SILHOUETTE_PRODUCT_INFO_20261003[code];
  if (!direct) return null;
  if (!direct.sameProductInfo) return direct;
  const base = SILHOUETTE_PRODUCT_INFO_20261003[direct.sameProductInfo] || {};
  const { sameProductInfo, ...own } = direct;
  return { ...base, ...own };
}

function applyProductOverrides(p) {
  const code = codeOf(p);
  const priceOverride = PRODUCT_OVERRIDES_20261002[code] || {};
  const silhouetteInfo = resolveSilhouetteProductInfo(code) || {};
  const review = PRODUCT_REVIEW_OVERRIDES_20261005[code] || null;
  if (!Object.keys(priceOverride).length && !Object.keys(silhouetteInfo).length && !review) return p;

  const reviewOverride = review ? {
    ...(review.n ? { name: review.n, storeName: review.n, productName: review.n, seoName: review.n } : {}),
    ...(review.cat ? { category: review.cat } : {}),
    ...(review.l ? { length: review.l } : {}),
    ...(review.f ? { fit: review.f } : {}),
    ...(review.co ? { color: review.co, variantColor: review.co } : {})
  } : {};

  const merged = { ...p, ...priceOverride, ...silhouetteInfo, ...reviewOverride };
  if (review) {
    const containsRemove = (review.rm || []).map(x => norm(x)).filter(Boolean);
    const exactRemove = new Set();
    const target = review.cat || '';
    if (target !== 'TOP') exactRemove.add(norm('TOP'));
    if (target !== 'BLOUSE') exactRemove.add(norm('BLOUSE'));
    if (target !== 'TWO_PIECE') {
      exactRemove.add(norm('TWO PIECE'));
      exactRemove.add(norm('TWO_PIECE'));
    }
    if (target === 'MINI') ['MIDI','LONG','미디','롱','미디원피스','롱원피스','롱드레스'].forEach(x => exactRemove.add(norm(x)));
    if (target === 'MIDI') ['MINI','LONG','미니','롱','미니원피스','롱원피스'].forEach(x => exactRemove.add(norm(x)));
    if (target === 'LONG') ['MINI','MIDI','미니','미디','미니원피스','미디원피스'].forEach(x => exactRemove.add(norm(x)));

    const extras = [code, merged.name, review.l, review.f, review.co, review.x]
      .filter(Boolean)
      .flatMap(x => String(x).split(/[,/]+/))
      .map(x => x.trim())
      .filter(Boolean);

    const mergeReviewList = value => {
      const base = Array.isArray(value) ? value : [];
      const kept = base.filter(item => {
        const key = norm(item);
        if (exactRemove.has(key)) return false;
        if (containsRemove.some(term => key.includes(term))) return false;
        return true;
      });
      return [...new Set([...kept, ...extras])];
    };
    merged.tags = mergeReviewList(merged.tags);
    merged.styleTags = mergeReviewList(merged.styleTags);
    merged.searchKeywords = mergeReviewList(merged.searchKeywords);

    if (code === 'S961') {
      merged.mainCopy = '핑크 바디와 화이트 꼬임 배색, 오프숄더 A라인 실루엣이 돋보이는 미니원피스입니다.';
      merged.desc = '핑크와 화이트의 선명한 배색에 꼬임 디테일을 더한 오프숄더 미니원피스입니다. 허리 아래로 자연스럽게 퍼지는 A라인 실루엣이 경쾌하고 여성스러운 분위기를 만들어줍니다.';
      merged.description = merged.desc;
      merged.points = ['오프숄더', '화이트배색', '꼬임', 'A라인'];
      merged.whyYoullLoveIt = ['오프숄더', '화이트배색', '꼬임', 'A라인'];
    }
    if (code === 'T130') {
      merged.mainCopy = '블랙 오프숄더와 러플 디테일, 머메이드 실루엣이 돋보이는 투피스입니다.';
      merged.desc = '블랙 컬러의 오프숄더 상의와 러플 디테일이 시선을 끌고, 머메이드 라인이 여성스러운 실루엣을 살려주는 투피스입니다.';
      merged.description = merged.desc;
    }
    if (code === 'TIA-S759') {
      merged.mainCopy = '골지 조직과 셔링이 포인트인 슬리브리스 니트탑입니다.';
      merged.desc = '바디라인을 깔끔하게 잡아주는 골지 니트 소재에 셔링 디테일을 더한 슬리브리스 탑입니다. 단독 상의로 코디하기 좋은 아이템입니다.';
      merged.description = merged.desc;
    }
    if (code === 'P019') {
      merged.mainCopy = '타이넥과 드레이프 라인이 우아하게 이어지는 셀린 롱드레스입니다.';
      merged.desc = '목선을 감싸는 타이넥 디테일과 부드럽게 흐르는 드레이프 라인이 포인트인 롱드레스입니다. 슬림한 실루엣으로 파티와 행사, 촬영 스타일링에 활용하기 좋습니다.';
      merged.description = merged.desc;
    }
  }

  merged.pendingProductInfo = Object.keys(silhouetteInfo).length ? false : p.pendingProductInfo;
  merged.sourceInfoNote = review
    ? '2026-10-05 사용자 검토표 확정값 반영'
    : Object.keys(silhouetteInfo).length
      ? '2026-10-03 실루엣 제품정보 이미지 기준 실측·소재·착용정보 반영'
      : '2026-10-02 사용자 확정 판매가격 반영';
  return merged;
}

const PERMANENTLY_REMOVED_PRODUCT_CODES = new Set([
  'T055', 'T056', 'T057', 'T058', // 2026-12-19 요청 삭제
  'TIA-S900', 'TIA-S901', 'TIA-S867', // 2026-12-19 티아라 단종 상품
  'S958', 'S957', 'S697', 'S698',
  'TIA-S808', 'TIA-S809', 'TIA-S810', 'TIA-S811',
  'N260124', 'N260126', 'N260133', 'N260122', 'N260123', 'JES-303', 'JES-305', 'JES-307', 'JES-301', 'ANC-4092', 'ANC-4039', 'ANC-4038', 'ANC-4018', 'ANC-4010', 'ANC-4060', 'ANC-4020', 'JES-381', 'HIYA-S883', 'JES-324', 'JES-323', 'JES-319', 'JES-318', 'JES-316', 'JES-317', 'JES-315', 'JES-312', 'JES-308', 'JES-204', 'JES-199', 'JES-194', 'JES-193', 'JES-109', 'P038'
]);

const ARCHIVED_PRODUCT_CODES = new Set([
  'S709', 'S710', 'S671', 'S672', 'S670', 'S696', 'S695',
  'TIA-S852', 'TIA-S851', 'TIA-S850', 'TIA-S774', 'TIA-S773',
  'TIA-S768', 'TIA-S769', 'TIA-S762', 'TIA-S763',
  'TIA-S933', 'TIA-S932', 'TIA-S931', 'TIA-S930', 'TIA-S929', 'TIA-S928',
  'TIA-S902', 'N260125',
  'TIA-S764', 'TIA-S765',
  // 2026-10-16 requested hidden products (restorable)
  'S990', 'S991', 'S992', 'JES-176', 'JES-306', 'JES-304',
  'JES-310', 'JES-311', 'JES-313', 'S725', 'JES-302', 'N260079'
]);

function isShowroomExcludedProduct(p) {
  const code = codeOf(p);
  return PERMANENTLY_REMOVED_PRODUCT_CODES.has(code) || ARCHIVED_PRODUCT_CODES.has(code);
}

const NICE_PICK_PREVIEW_LIMIT = 16;
const NICE_PICK_TOTAL_LIMIT = 50;
const NICE_PICK_CODES = [
  "ANC-5049",
  "T385",
  "JES-619",
  "T417",
  "T625",
  "T382",
  "SIL-ANGEL-PINK",
  "T450",
  "T628",
  "T419",
  "JINI-006",
  "T651",
  "T430",
  "T416",
  "JES-2609-26",
  "T390",
  "ANC-5057",
  "ANC-5075",
  "T420",
  "T433",
  "T446",
  "T448",
  "T404",
  "T363",
  "T392",
  "T354",
  "T365",
  "T441",
  "JES-605",
  "JES-614",
  "JES-620",
  "JES-618",
  "JES-625",
  "JES-606",
  "T384",
  "T386",
  "T260",
  "T248",
  "T303",
  "T289",
  "T291",
  "T283",
  "T285",
  "T301",
  "T242",
  "T252",
  "T254",
  "T258",
  "T295",
  "T297"
];

const KAKAO_URL = 'https://qr.kakao.com/talk/aGDd1dyfDwbjsvFXshqsTJhGWWc-';
const INSTA_URL = 'https://www.instagram.com/dongdaemun_migliore_nice/';
const BLOG_URL = 'https://blog.naver.com/dongdaemun_nice';
const SMARTSTORE_URL = 'https://smartstore.naver.com/nisshop'; // 스마트스토어 주소
const VIP_STORAGE_KEY = 'niceVipUntil';
const LANG_STORAGE_KEY = 'niceLang';
const VIP_TTL_MS = 12 * 60 * 60 * 1000;
const VIP_CODE_CHARS = [78, 73, 67, 69, 86, 73, 80];
const LANGS = [
  { code: 'ko', label: '한국어' },
  { code: 'en', label: 'EN' },
  { code: 'zh', label: '中文' },
  { code: 'ja', label: '日本語' }
];
const I18N = {
  ko: {
    searchPlaceholder: '상품번호, 컬러, 원피스, 블라우스 검색',
    item: 'items',
    picks: 'picks',
    productCode: '상품번호',
    similarSearch: '비슷한 옷 검색',
    noPhoto: '문의 가능',
    priceInquiry: '가격문의',
    priceInquiryNote: '카카오톡으로 재고/가격 확인',
    detailPriceNote: '재고와 가격은 카카오톡으로 바로 확인해드립니다.',
    stylePoint: '스타일 포인트',
    recommendFor: '추천 상황',
    detailDesc: '상세 설명',
    sizeGuide: '사이즈 가이드',
    sizeAsk: '상세 사이즈는 카카오톡으로 문의해 주세요.',
    topBottom: '하의',
    topDress: '상의/원피스',
    actualSize: '실측',
    size: '사이즈',
    chest: '가슴',
    waist: '허리',
    hip: '힙',
    sleeve: '소매',
    totalLength: '총장',
    color: '컬러',
    fabric: '소재',
    lining: '안감',
    stretch: '신축성',
    cap: '캡',
    sheer: '비침',
    thickness: '두께',
    zipper: '지퍼',
    ask: '문의',
    commonNote: '재고, 실측, 피팅 상담은 상품코드와 함께 카카오톡으로 문의해 주세요.',
    productAsk: '상품 문의',
    instaAsk: '인스타 DM 문의',
    similarTitle: '비슷한 옷 추천',
    similarDesc: '{name} 기준 {profile}스타일을 모았습니다.',
    close: '닫기',
    empty: '조건에 맞는 상품이 없습니다. 카카오톡으로 원하시는 스타일을 보내주시면 비슷한 상품을 추천드릴게요.',
    dataFail: '상품 데이터를 불러오지 못했습니다.',
    communityCopy: '예쁜 옷은 많지만, 나에게 어울리는 옷은 여기에 있습니다.<br>NICE가 고른 신상과 추천 코디를 쇼룸에서 먼저 확인해보세요.',
    communityGuide: '마음에 드는 상품은 상품번호와 함께 문의해 주세요.<br>재고·사이즈·피팅 가능 여부를 빠르게 안내해드립니다.',
    kakaoAsk: '카카오톡 문의',
    vipAuth: 'VIP 인증',
    smartstoreGo: '네이버 등록상품 보기',
    vipViewSameDay: '당일발송 상품 보기',
    vipClear: '인증해제',
    vipTitle: 'VIP 인증',
    vipDesc: 'VIP 고객에게만 공개되는 셀렉션을 보여드립니다.',
    vipPlaceholder: '인증코드를 입력해 주세요',
    cancel: '취소',
    verify: '인증하기',
    vipOk: 'VIP 인증이 완료되었습니다.',
    vipError: '인증코드가 올바르지 않습니다.',
    fittingAvailable: '피팅가능',
    sameDay: '당일발송',
    showroomIntro: '캡처 또는 상품코드로 문의 주세요.',
    newIntro: '최근 새로 입고된 신상 라인입니다. 매장 피팅 가능 여부와 재고는 카카오톡으로 바로 확인해주세요.',
    bestIntro: '쇼룸에서 먼저 추천드리는 인기 스타일입니다.',
    costumeIntro: '마린룩, 세일러룩, 스쿨룩, 유니폼룩까지 함께 찾을 수 있는 Costume 라인입니다.',
    miniIntro: '파티, 클럽, 촬영에 활용하기 좋은 미니 원피스 라인입니다.',
    midiIntro: '조금 더 차분하고 고급스러운 무드의 미디 드레스 라인입니다.',
    twoPieceIntro: '상의와 하의 조합으로 스타일링하기 좋은 투피스 라인입니다.',
    longIntro: '무대, 행사, 특별한 촬영에 어울리는 롱 드레스 라인입니다.',
    editorDesc: '지금 쇼룸에서 먼저 보여드리고 싶은 제품입니다.',
    smartstoreDesc: '네이버에 등록된 일부 상품을 모아봤어요.',
    smartstoreBest: '네이버 등록상품 BEST',
    viewAllProducts: '전체 상품 보기',
    julyMore: '7월 신상 더보기',
    augustMore: '8월 신상 더보기',
    editorsMore: "NICE'S PICK 더보기",
    dmGuideTitle: '캡처/상품코드로 문의 주세요.',
    dmGuideLine: '재고·피팅 바로 확인해드릴게요.',
    luxury: '럭셔리',
    sameDesignColors: '같은 디자인 다른 컬러',
    coordinatedLook: '코디 상품',
    viewProduct: '상품 보기',
    contactPrefix: '상품 문의드립니다.',
    contactStockSizePrice: '재고/사이즈/가격 안내 부탁드립니다.',
    wearInfo: '착용 정보',
    photoRuleKicker: '사진 안내',
    photoRuleTitle: '쇼룸 사진은 상품을 고르기 쉽게 정리되어 있습니다.',
    photoRuleMain: '대표컷',
    photoRuleMainCopy: '전체 핏과 분위기를 먼저 확인할 수 있습니다.',
    photoRuleDetail: '상세컷',
    photoRuleDetailCopy: '길이, 색감, 소재, 포인트를 차례로 확인할 수 있습니다.',
    photoRuleContact: '상담컷',
    photoRuleContactCopy: '마음에 드는 상품은 캡처 또는 상품코드로 문의해 주세요.',
    imagePrev: '이전 사진',
    imageNext: '다음 사진',
    newDesc: 'NICE가 엄선한 신상 중심 셀렉션입니다.',
    collectionAugust: '최근 입고된 신상 셀렉션',
    collectionJuly: '7월 신상만 모은 셀렉션',
    collectionA: '6월 마지막 신상 제품만 모은 셀렉션',
    collectionB: '투피스와 세트 아이템으로 완성하는 스타일링',
    collectionC: '특별한 순간을 위한 미디·롱 드레스 셀렉션',
    collectionD: '클럽룩·파티룩으로 입기 좋은 미니원피스 셀렉션',
    collectionE: '77·88 사이즈까지 확인 가능한 추천 셀렉션'
  },
  en: {
    searchPlaceholder: 'Search mini, slim fit, party look, stage outfit',
    item: 'items', picks: 'picks', productCode: 'Code', similarSearch: 'Find similar styles', noPhoto: 'Ask us',
    priceInquiry: 'Ask for price', priceInquiryNote: 'Check stock/price via KakaoTalk', detailPriceNote: 'Stock and price are confirmed quickly via KakaoTalk.',
    stylePoint: 'Style Points', recommendFor: 'Recommended For', detailDesc: 'Details', sizeGuide: 'Size Guide', sizeAsk: 'Ask us on KakaoTalk for detailed measurements.',
    topBottom: 'Bottom', topDress: 'Top/Dress', actualSize: 'Measurements', size: 'Size', chest: 'Chest', waist: 'Waist', hip: 'Hip', sleeve: 'Sleeve', totalLength: 'Length',
    color: 'Color', fabric: 'Fabric', lining: 'Lining', stretch: 'Stretch', cap: 'Cup', sheer: 'Sheer', thickness: 'Thickness', zipper: 'Zipper', ask: 'Ask',
    commonNote: 'For stock, measurements, and fitting advice, send us the product code on KakaoTalk.',
    productAsk: 'Product Inquiry', instaAsk: 'Instagram DM', similarTitle: 'Similar Styles', similarDesc: 'Based on {name}, we gathered {profile}styles.', close: 'Close',
    empty: 'No matching products. Send your preferred style on KakaoTalk and we will recommend similar items.', dataFail: 'Product data could not be loaded.',
    communityCopy: 'There are many beautiful clothes, but the one that suits you is here.<br>Check NICE new arrivals and styling picks in the showroom first.',
    communityGuide: 'Send us the product code for any item you like.<br>We will quickly check stock, size, and fitting availability.',
    kakaoAsk: 'KakaoTalk Inquiry', smartstoreGo: 'View Naver items', vipAuth: 'VIP Access', vipViewSameDay: 'View Same-Day Items', vipClear: 'Clear VIP', vipTitle: 'VIP Access',
    vipDesc: 'View selections available only to VIP customers.', vipPlaceholder: 'Enter VIP code', cancel: 'Cancel', verify: 'Verify', vipOk: 'VIP access confirmed.', vipError: 'Invalid VIP code.',
    fittingAvailable: 'Fitting available', sameDay: 'Same-day',
    showroomIntro: 'Search by mood or length. Send us the product code to quickly check stock and size.',
    newIntro: 'Recently arrived styles. Ask on KakaoTalk for fitting availability and stock.', bestIntro: 'Popular styles recommended by the showroom.',
    costumeIntro: 'Costume edit including sailor, school, uniform, and concept looks.', miniIntro: 'Mini dress styles for parties, clubs, and shoots.',
    midiIntro: 'Midi dress styles with a calmer, elevated mood.', twoPieceIntro: 'Two-piece styling with matching tops and bottoms.', longIntro: 'Long dress styles for stage, events, and special shoots.',
    editorDesc: 'Products we want to show first in the showroom.',
    smartstoreDesc: 'A curated selection of items listed on Naver.',
    smartstoreBest: 'Best on Naver',
    viewAllProducts: 'View all products',
    julyMore: 'View July arrivals',
    augustMore: 'View August arrivals',
    editorsMore: "View NICE'S PICK",
    dmGuideTitle: 'Send a screenshot or product code.',
    dmGuideLine: 'We will quickly check stock and fitting.',
    luxury: 'Luxury',
    sameDesignColors: 'Other colors in this design',
    coordinatedLook: 'Coordinated Look',
    viewProduct: 'View product',
    contactPrefix: 'Product inquiry.',
    contactStockSizePrice: 'Please check stock, size, and price.',
    wearInfo: 'Wear Information',
    photoRuleKicker: 'PHOTO GUIDE',
    photoRuleTitle: 'Showroom images are arranged to help you choose with confidence.',
    photoRuleMain: 'Main image',
    photoRuleMainCopy: 'Check the overall fit and mood first.',
    photoRuleDetail: 'Detail image',
    photoRuleDetailCopy: 'Review length, color, fabric, and design points in order.',
    photoRuleContact: 'Inquiry image',
    photoRuleContactCopy: 'Send a screenshot or product code for quick assistance.',
    imagePrev: 'Previous photo',
    imageNext: 'Next photo', newDesc: 'New designs selected by NICE. Check colors and options in product details.',
    collectionAugust: 'August new-arrival selection',
    collectionJuly: 'July new-arrival selection', collectionA: 'June final new-arrival selection', collectionB: 'Set-up and styling edit', collectionC: 'Midi and long dress edit for special moments', collectionD: 'Mini dress selection for club and party looks', collectionE: 'Recommended styles available in 77/88 sizing'
  },
  zh: {
    searchPlaceholder: '搜索迷你、修身、派对风、舞台服',
    item: '件', picks: '款', productCode: '商品代码', similarSearch: '查找相似款', noPhoto: '可咨询',
    priceInquiry: '价格咨询', priceInquiryNote: '通过 KakaoTalk 确认库存/价格', detailPriceNote: '库存和价格可通过 KakaoTalk 快速确认。',
    stylePoint: '风格亮点', recommendFor: '推荐场合', detailDesc: '详细说明', sizeGuide: '尺码指南', sizeAsk: '详细尺码请通过 KakaoTalk 咨询。',
    topBottom: '下装', topDress: '上衣/连衣裙', actualSize: '实测', size: '尺码', chest: '胸围', waist: '腰围', hip: '臀围', sleeve: '袖长', totalLength: '衣长',
    color: '颜色', fabric: '面料', lining: '内衬', stretch: '弹性', cap: '胸垫', sheer: '透视', thickness: '厚度', zipper: '拉链', ask: '咨询',
    commonNote: '库存、实测和试穿建议请带商品代码通过 KakaoTalk 咨询。',
    productAsk: '商品咨询', instaAsk: 'Instagram 私信', similarTitle: '相似款推荐', similarDesc: '以 {name} 为参考，为您整理了 {profile}风格。', close: '关闭',
    empty: '没有符合条件的商品。请通过 KakaoTalk 发送想要的风格，我们会推荐相似款。', dataFail: '无法加载商品数据。',
    communityCopy: '好看的衣服很多，但适合你的那一件就在这里。<br>请先在展厅确认 NICE 精选新款和推荐搭配。',
    communityGuide: '喜欢的商品请连同商品代码一起咨询。<br>我们会快速确认库存、尺码和试穿情况。',
    kakaoAsk: 'KakaoTalk 咨询', smartstoreGo: '查看 Naver 商品', vipAuth: 'VIP 认证', vipViewSameDay: '查看当日发货', vipClear: '解除认证', vipTitle: 'VIP 认证',
    vipDesc: '显示仅 VIP 顾客可见的精选商品。', vipPlaceholder: '请输入认证码', cancel: '取消', verify: '认证', vipOk: 'VIP 认证完成。', vipError: '认证码不正确。',
    fittingAvailable: '可试穿', sameDay: '当日发货',
    showroomIntro: '可按氛围或长度搜索。喜欢的商品请用商品代码咨询库存和尺码。',
    newIntro: '最近新入库的款式。试穿和库存请通过 KakaoTalk 确认。', bestIntro: 'NICE 展厅推荐的人气款式。',
    costumeIntro: '包含水手风、校园风、制服风和概念造型的 Costume 系列。', miniIntro: '适合派对、夜店和拍摄的迷你连衣裙系列。',
    midiIntro: '更沉稳高级的中长款连衣裙系列。', twoPieceIntro: '上衣和下装组合的套装系列。', longIntro: '适合舞台、活动和特别拍摄的长裙系列。',
    editorDesc: 'NICE 展厅优先推荐的精选商品。',
    smartstoreDesc: '为您整理了部分已上架 Naver 的商品。',
    smartstoreBest: 'Naver热卖款',
    viewAllProducts: '查看全部商品',
    julyMore: '查看7月新品',
    augustMore: '查看8月新品',
    editorsMore: '查看推荐款',
    dmGuideTitle: '请发送截图或商品代码。',
    dmGuideLine: '我们会快速确认库存和试穿。',
    luxury: '高级',
    sameDesignColors: '同款其他颜色',
    coordinatedLook: '搭配商品',
    viewProduct: '查看商品',
    contactPrefix: '商品咨询。',
    contactStockSizePrice: '请确认库存、尺码和价格。',
    wearInfo: '穿着信息',
    photoRuleKicker: '图片说明',
    photoRuleTitle: '展厅图片按照便于挑选商品的顺序整理。',
    photoRuleMain: '主图',
    photoRuleMainCopy: '先确认整体版型和氛围。',
    photoRuleDetail: '细节图',
    photoRuleDetailCopy: '依次确认长度、颜色、面料和设计重点。',
    photoRuleContact: '咨询图',
    photoRuleContactCopy: '请发送截图或商品代码，我们会快速协助。',
    imagePrev: '上一张',
    imageNext: '下一张', newDesc: 'NICE 精选的新款设计。颜色和选项请在商品详情中确认。',
    collectionAugust: '8月新款精选',
    collectionJuly: '7月新款精选', collectionA: '6月最后新款精选', collectionB: '套装与造型精选', collectionC: '特别场合中长裙精选', collectionD: '适合派对与夜店风的迷你连衣裙精选', collectionE: '77/88尺码可咨询推荐款'
  },
  ja: {
    searchPlaceholder: 'ミニ、スリム、パーティールック、ステージ衣装を検索',
    item: '点', picks: '点', productCode: '商品コード', similarSearch: '似た服を探す', noPhoto: 'お問い合わせ可',
    priceInquiry: '価格問い合わせ', priceInquiryNote: 'KakaoTalkで在庫/価格を確認', detailPriceNote: '在庫と価格はKakaoTalkで確認できます。',
    stylePoint: 'スタイルポイント', recommendFor: 'おすすめシーン', detailDesc: '詳細説明', sizeGuide: 'サイズガイド', sizeAsk: '詳細サイズはKakaoTalkでお問い合わせください。',
    topBottom: 'ボトム', topDress: 'トップス/ワンピース', actualSize: '実寸', size: 'サイズ', chest: 'バスト', waist: 'ウエスト', hip: 'ヒップ', sleeve: '袖丈', totalLength: '総丈',
    color: 'カラー', fabric: '素材', lining: '裏地', stretch: '伸縮性', cap: 'カップ', sheer: '透け感', thickness: '厚み', zipper: 'ファスナー', ask: '問い合わせ',
    commonNote: '在庫、実寸、フィッティング相談は商品コードと一緒にKakaoTalkでお問い合わせください。',
    productAsk: '商品問い合わせ', instaAsk: 'Instagram DM', similarTitle: '似た服のおすすめ', similarDesc: '{name}を基準に{profile}スタイルを集めました。', close: '閉じる',
    empty: '条件に合う商品がありません。希望スタイルをKakaoTalkで送っていただければ似た商品をご提案します。', dataFail: '商品データを読み込めませんでした。',
    communityCopy: 'きれいな服はたくさんありますが、自分に似合う一着はここにあります。<br>NICEが選んだ新作とおすすめコーデをショールームで先にご確認ください。',
    communityGuide: '気になる商品は商品コードと一緒にお問い合わせください。<br>在庫・サイズ・試着可否をすぐにご案内します。',
    kakaoAsk: 'KakaoTalk問い合わせ', smartstoreGo: 'Naver掲載商品を見る', vipAuth: 'VIP認証', vipViewSameDay: '当日発送商品を見る', vipClear: '認証解除', vipTitle: 'VIP認証',
    vipDesc: 'VIPのお客様限定のセレクションを表示します。', vipPlaceholder: '認証コードを入力してください', cancel: 'キャンセル', verify: '認証', vipOk: 'VIP認証が完了しました。', vipError: '認証コードが正しくありません。',
    fittingAvailable: '試着可', sameDay: '当日発送',
    showroomIntro: '雰囲気や丈で検索できます。気になる商品は商品コードで在庫とサイズを確認できます。',
    newIntro: '最近入荷した新作ラインです。試着可否と在庫はKakaoTalkで確認できます。', bestIntro: 'ショールームおすすめの人気スタイルです。',
    costumeIntro: 'マリン、セーラー、スクール、ユニフォーム風まで探せるCostumeラインです。', miniIntro: 'パーティー、クラブ、撮影に使いやすいミニワンピースラインです。',
    midiIntro: '落ち着いた高級感のあるミディドレスラインです。', twoPieceIntro: 'トップスとボトムスで完成するツーピースラインです。', longIntro: 'ステージ、イベント、特別な撮影に合うロングドレスラインです。',
    editorDesc: '今ショールームで先にお見せしたい商品です。',
    smartstoreDesc: 'Naverに掲載中の一部商品をまとめました。',
    smartstoreBest: 'Naver販売中 BEST',
    viewAllProducts: '全商品を見る',
    julyMore: '7月新作を見る',
    augustMore: '8月新作を見る',
    editorsMore: 'おすすめを見る',
    dmGuideTitle: 'スクショまたは商品コードを送ってください。',
    dmGuideLine: '在庫と試着可否をすぐ確認します。',
    luxury: 'ラグジュアリー',
    sameDesignColors: '同デザインの他カラー',
    coordinatedLook: 'コーデ商品',
    viewProduct: '商品を見る',
    contactPrefix: '商品問い合わせです。',
    contactStockSizePrice: '在庫・サイズ・価格の案内をお願いします。',
    wearInfo: '着用情報',
    photoRuleKicker: '写真ガイド',
    photoRuleTitle: 'ショールーム写真は商品を選びやすい順番で整理しています。',
    photoRuleMain: 'メイン写真',
    photoRuleMainCopy: '全体のフィット感と雰囲気を最初に確認できます。',
    photoRuleDetail: '詳細写真',
    photoRuleDetailCopy: '丈感・色味・素材・デザインポイントを確認できます。',
    photoRuleContact: '相談用写真',
    photoRuleContactCopy: 'スクショまたは商品コードを送ってください。',
    imagePrev: '前の写真',
    imageNext: '次の写真', newDesc: 'NICEが選んだ新作デザインです。カラーとオプションは商品詳細でご確認ください。',
    collectionAugust: '8月入荷の新作セレクション',
    collectionJuly: '7月入荷の新作セレクション', collectionA: '6月最後の新作セレクション', collectionB: 'セットアップ＆スタイリング編集', collectionC: '特別な日のミディ・ロングドレス編集', collectionD: 'クラブ・パーティー向けミニドレス編集', collectionE: '77/88サイズ対応のおすすめセレクション'
  }
};
let PRODUCTS = [];
let FILTER = 'HOME';
let currentImages = [];
let currentImageIndex = 0;
let currentProduct = null;
let modalHistoryOpen = false;
let searchHistoryActive = false;
let SIMILAR_CODE = '';
let showroomHeroTimer = 0;
let LANG = localStorage.getItem(LANG_STORAGE_KEY) || 'ko';
if (!I18N[LANG]) LANG = 'ko';

let detailOpenedAt = 0;
let detailOpenedCode = '';
let searchTrackTimer = 0;
const pageOpenedAt = Date.now();

function campaignContext() {
  const params = new URLSearchParams(window.location.search);
  return {
    utm_source: params.get('utm_source') || '',
    utm_medium: params.get('utm_medium') || '',
    utm_campaign: params.get('utm_campaign') || '',
    utm_content: params.get('utm_content') || '',
    utm_term: params.get('utm_term') || ''
  };
}

function trackShowroomEvent(name, params = {}) {
  const payload = {
    ...campaignContext(),
    ...params,
    showroom_filter: FILTER,
    showroom_lang: LANG
  };
  if (typeof window.gtag === 'function') {
    window.gtag('event', name, payload);
  }
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== 'function') {
    window.dataLayer.push({ event: name, ...payload });
  }
}

function scheduleSearchTracking() {
  clearTimeout(searchTrackTimer);
  const term = q.value.trim();
  if (!term) return;
  searchTrackTimer = setTimeout(() => {
    const results = PRODUCTS.filter(match).length;
    trackShowroomEvent('search', {
      search_term: term,
      search_results: results,
      search_source: 'search_box'
    });
  }, 900);
}

function trackDetailDwell() {
  if (!detailOpenedAt || !detailOpenedCode) return;
  const seconds = Math.max(1, Math.round((Date.now() - detailOpenedAt) / 1000));
  trackShowroomEvent('product_detail_dwell', {
    item_id: detailOpenedCode,
    dwell_seconds: seconds
  });
  detailOpenedAt = 0;
  detailOpenedCode = '';
}

const COLLECTIONS = [
  // 쇼룸 메인 컬렉션은 항상 6개만 유지합니다.
  { key: 'SEPTEMBER_NEW', filter: 'COL_SEPTEMBER', title: '9월 신상', name: 'September New Selection', desc: '이번 9월에 새로 입고된 NICE 신상 셀렉션입니다. 색상, 사이즈, 재고는 카카오톡으로 문의해 주세요.' },
  { key: 'AUGUST_NEW', filter: 'COL_AUGUST', title: '8월 신상', name: 'August New Selection', desc: '이번 8월에 새로 입고된 NICE 신상 셀렉션입니다. 색상, 사이즈, 재고는 카카오톡으로 문의해 주세요.' },
  { key: 'JULY_NEW', filter: 'COL_JULY', title: '7월 신상', name: 'July New Selection', desc: '이번 7월에 새로 입고된 NICE 신상 셀렉션입니다. 색상, 사이즈, 재고는 카카오톡으로 문의해 주세요.' },
  { key: 'A', filter: 'COL_A', title: 'Collection A', name: 'June Final New Arrival', desc: '6월 마지막 신상 제품만 모은 셀렉션' },
  { key: 'B', filter: 'COL_B', title: 'Collection B', name: 'Set-up & Styling Edit', desc: '투피스와 세트 아이템으로 완성하는 스타일링' },
  { key: 'C', filter: 'COL_C', title: 'Collection C', name: 'Evening & Long Edit', desc: '특별한 순간을 위한 미디·롱 드레스 셀렉션' },
  { key: 'D', filter: 'COL_D', title: 'Collection D', name: 'Mini Dress Edit', desc: '클럽룩·파티룩으로 입기 좋은 미니원피스 셀렉션' }
];
const JESSICA_STORE_STOCK_CODES = new Set(['JES-176', 'JES-193', 'JES-194', 'JES-199', 'JES-204', 'JES-369', 'JES-109', 'JES-309', 'JES-326']);
const FILTERS_BASE = ['HOME', 'ALL', 'BEST', 'COSTUME', 'ANC_NEW', 'TIARA_NEW', 'LUXURY_NEW'];
const LABEL = {
  HOME: 'HOME',
  ALL: 'ALL',
  BEST: "NICE'S PICK",
  NEW: 'NEW ARRIVAL',
  COSTUME: 'COSTUME',
  ANC_NEW: '앙크 NEW',
  TIARA_NEW: 'TIARA NEW',
  LUXURY_NEW: 'LUXURY NEW',
  STYLE_CLUB: '클럽룩',
  MINI: '미니',
  MIDI: '미디',
  TWO_PIECE: '투피스',
  LONG: '롱드레스',
  COL_JESSICA: '제시카 입고',
  COL_AUGUST: '신상',
  COL_JULY: '7월 신상',
  COL_A: 'COLLECTION A',
  COL_B: 'COLLECTION B',
  COL_C: 'COLLECTION C',
  COL_D: 'COLLECTION D',
  COL_E: 'COLLECTION E',
  SAME_DAY: '당일발송'
};
const QUICK_BASE = [
  '전체', 'NEW ARRIVAL', '미니원피스', '미디원피스', '롱드레스', '슬림핏', '럭셔리', '투피스', '블라우스', '스커트', '77/88가능',
  '머메이드', '탑', '오프숄더', '원숄더', '홀터넥', '스퀘어넥', '카라넥',
  '민소매', '반소매', '긴소매', '레이스', '리본', '셔링', '프린트'
];
const QUICK_VIP = [];
const QUICK_LABELS = {
  ko: {},
  en: { '\uc804\uccb4': 'All', '\ubbf8\ub2c8\uc6d0\ud53c\uc2a4': 'Mini dress', '\ubbf8\ub514\uc6d0\ud53c\uc2a4': 'Midi dress', '\ub871\ub4dc\ub808\uc2a4': 'Long dress', 'A\ub77c\uc778': 'A-line', '\uc2ac\ub9bc\ud54f': 'Slim fit', '\ub7ed\uc154\ub9ac': 'Luxury', '\ud22c\ud53c\uc2a4': 'Two-piece', '\ucf54\uc2a4\ud2ac': 'Costume', '\ud654\uc774\ud2b8\ub8e9': 'White look', '\ub2f9\uc77c\ubc30\uc1a1': 'Same-day', '77/88\uac00\ub2a5': '77/88 size' },
  zh: { '\uc804\uccb4': '\u5168\u90e8', '\ubbf8\ub2c8\uc6d0\ud53c\uc2a4': '\u8ff7\u4f60\u8fde\u8863\u88d9', '\ubbf8\ub514\uc6d0\ud53c\uc2a4': '\u4e2d\u957f\u8fde\u8863\u88d9', '\ub871\ub4dc\ub808\uc2a4': '\u957f\u793c\u670d', 'A\ub77c\uc778': 'A\u5b57\u7248', '\uc2ac\ub9bc\ud54f': '\u4fee\u8eab', '\ub7ed\uc154\ub9ac': '\u9ad8\u7ea7', '\ud22c\ud53c\uc2a4': '\u5957\u88c5', '\ucf54\uc2a4\ud2ac': '\u4e3b\u9898\u670d', '\ud654\uc774\ud2b8\ub8e9': '\u767d\u8272\u7cfb', '\ub2f9\uc77c\ubc30\uc1a1': '\u5f53\u65e5\u53d1\u8d27', '77/88\uac00\ub2a5': '77/88\u53ef\u7a7f' },
  ja: { '\uc804\uccb4': '\u3059\u3079\u3066', '\ubbf8\ub2c8\uc6d0\ud53c\uc2a4': '\u30df\u30cb\u30c9\u30ec\u30b9', '\ubbf8\ub514\uc6d0\ud53c\uc2a4': '\u30df\u30c7\u30a3\u30c9\u30ec\u30b9', '\ub871\ub4dc\ub808\uc2a4': '\u30ed\u30f3\u30b0\u30c9\u30ec\u30b9', 'A\ub77c\uc778': 'A\u30e9\u30a4\u30f3', '\uc2ac\ub9bc\ud54f': '\u30b9\u30ea\u30e0', '\ub7ed\uc154\ub9ac': '\u30e9\u30b0\u30b8\u30e5\u30a2\u30ea\u30fc', '\ud22c\ud53c\uc2a4': '\u30c4\u30fc\u30d4\u30fc\u30b9', '\ucf54\uc2a4\ud2ac': '\u30b3\u30b9\u30c1\u30e5\u30fc\u30e0', '\ud654\uc774\ud2b8\ub8e9': '\u30db\u30ef\u30a4\u30c8', '\ub2f9\uc77c\ubc30\uc1a1': '\u5f53\u65e5\u767a\u9001', '77/88\uac00\ub2a5': '77/88\u5bfe\u5fdc' }
};
const FILTER_LABELS = {
  ko: {},
  en: { '\uc804\uccb4': 'All', '\ubbf8\ub2c8\uc6d0\ud53c\uc2a4': 'Mini dress', '\ubbf8\ub514\uc6d0\ud53c\uc2a4': 'Midi dress', '\ub871\ub4dc\ub808\uc2a4': 'Long dress', 'A\ub77c\uc778': 'A-line', '\uc2ac\ub9bc\ud54f': 'Slim fit', '\ub7ed\uc154\ub9ac': 'Luxury', '\ud22c\ud53c\uc2a4': 'Two-piece', '\ucf54\uc2a4\ud2ac': 'Costume', '\ud654\uc774\ud2b8\ub8e9': 'White look', '\ub2f9\uc77c\ubc30\uc1a1': 'Same-day', '77/88\uac00\ub2a5': '77/88 size' },
  zh: { '\uc804\uccb4': '\u5168\u90e8', '\ubbf8\ub2c8\uc6d0\ud53c\uc2a4': '\u8ff7\u4f60\u8fde\u8863\u88d9', '\ubbf8\ub514\uc6d0\ud53c\uc2a4': '\u4e2d\u957f\u8fde\u8863\u88d9', '\ub871\ub4dc\ub808\uc2a4': '\u957f\u793c\u670d', 'A\ub77c\uc778': 'A\u5b57\u7248', '\uc2ac\ub9bc\ud54f': '\u4fee\u8eab', '\ub7ed\uc154\ub9ac': '\u9ad8\u7ea7', '\ud22c\ud53c\uc2a4': '\u5957\u88c5', '\ucf54\uc2a4\ud2ac': '\u4e3b\u9898\u670d', '\ud654\uc774\ud2b8\ub8e9': '\u767d\u8272\u7cfb', '\ub2f9\uc77c\ubc30\uc1a1': '\u5f53\u65e5\u53d1\u8d27', '77/88\uac00\ub2a5': '77/88\u53ef\u7a7f' },
  ja: { '\uc804\uccb4': '\u3059\u3079\u3066', '\ubbf8\ub2c8\uc6d0\ud53c\uc2a4': '\u30df\u30cb\u30c9\u30ec\u30b9', '\ubbf8\ub514\uc6d0\ud53c\uc2a4': '\u30df\u30c7\u30a3\u30c9\u30ec\u30b9', '\ub871\ub4dc\ub808\uc2a4': '\u30ed\u30f3\u30b0\u30c9\u30ec\u30b9', 'A\ub77c\uc778': 'A\u30e9\u30a4\u30f3', '\uc2ac\ub9bc\ud54f': '\u30b9\u30ea\u30e0', '\ub7ed\uc154\ub9ac': '\u30e9\u30b0\u30b8\u30e5\u30a2\u30ea\u30fc', '\ud22c\ud53c\uc2a4': '\u30c4\u30fc\u30d4\u30fc\u30b9', '\ucf54\uc2a4\ud2ac': '\u30b3\u30b9\u30c1\u30e5\u30fc\u30e0', '\ud654\uc774\ud2b8\ub8e9': '\u30db\u30ef\u30a4\u30c8', '\ub2f9\uc77c\ubc30\uc1a1': '\u5f53\u65e5\u767a\u9001', '77/88\uac00\ub2a5': '77/88\u5bfe\u5fdc' }
};
const EDITOR_SELECT_EXCLUDED_CODES = [];
const EDITOR_SELECT_LIMIT = 12;
const EDITOR_SELECT_PINNED_CODES = [
  'N260001',
  'N260002',
  'N260003',
  'N260006',
  'N260008',
  'N260039',
  'S755',
  'S678',
  'IMN-006',
  'IMN-007',
  'JES-384',
  'JES-381'
];
const CURRENT_NEW_CODES = ['JINI-001', 'JINI-003'];
const NEW_ARRIVAL_PINNED_CODES = [
  'JINI-001',
  'JINI-003',
  'JES-384',
  'JES-381',
  'JES-380',
  'JES-365',
  'S755',
  'S754',
  'S692',
  'S691',
  'S680',
  'S679',
  'S678',
  'N260204',
  'N260076',
  'N260044',
  'N260043',
  'P045'
];
const SMARTSTORE_PINNED_CODES = [
  'JES-384',
  'JES-381',
  'JES-380',
  'JES-365',
  'N260033-PINK',
  'N260033',
  'N260079',
  'N260093',
  'N260035',
  'IMN-007',
  'IMN-006',
  'P045',
  'P026',
  'P021',
  'P019',
  'S755',
  'S754',
  'S692',
  'S691',
  'S680',
  'S679',
  'S678',
  'N260204',
  'N260076',
  'N260044',
  'N260043',
  'N260039',
  'N260038',
  'N260037',
  'N260013',
  'N260012',
  'N260011',
  'N260008',
  'S726',
  'N260003',
  'N260002',
  'N260001',
  'N260006'
];
const COLLECTION_A_EXTRA_CODES = ['N260228', 'N260227', 'N260226', 'N260225'];
const SLIMFIT_EXCLUDED_CODES = new Set([
  'JES-308', 'JES-316', 'JES-323',
  'N260225', 'N260011', 'N260012', 'N260013',
  'ANC-4047', 'ANC-4068',
  'N260122', 'N260123', 'N260124', 'N260125', 'N260164'
]);
const COSTUME_STRONG = [
  '코스튬', '코스튬룩', '콘셉트룩', '컨셉룩', '마린룩', '마린', '세일러룩', '세일러',
  '스쿨룩', '스쿨', '교복룩', '교복', '유니폼룩', '유니폼', '파티코스튬',
  'costume', 'cosplay', 'sailor', 'school', 'uniform', '체크', '플리츠'
];
const COSTUME_SOFT = ['이벤트룩', '이벤트', '촬영룩', '촬영', '공연룩', '공연', '방송룩', '방송', 'event', 'stage'];
const SCENE_SEARCH = {
  '파티룩': ['파티', 'party', '행사', '모임', '브라이덜'],
  '클럽룩': ['클럽', 'club', '섹시', '슬림', '바디라인'],
  '무대의상': ['무대', '공연', '방송', '촬영', '행사', 'stage', '존재감', '조명'],
  '방송룩': ['방송', '촬영', '무대', 'stage', '존재감'],
  '촬영룩': ['촬영', '방송', '무대', '조명', '존재감']
};
const INTERNAL_WORDS = [
  '제시카', 'Jessica', 'jessica', '앙크', '앙크최', 'ANK', 'Ank', '티아라', 'Tiara', 'TIARA',
  '거래처', '공장', 'supplier', 'vendor', 'origin'
];
const WIDE_SIZE_SUPPLIERS = ['앙크최', '지니', '세윤', '펄', '희야', '햅번', '지나', '그레이스', '실루엣'];
const norm = s => String(s || '').toLowerCase();
const tags = p => Array.isArray(p.tags) ? p.tags : [];
const codeOf = p => String(p.code || '');
const mainImg = p => p.mainImage || p.thumbnail || p.cardImage || (Array.isArray(p.images) && p.images[0]) || (Array.isArray(p.cuts) && p.cuts[0] && p.cuts[0].url) || '';
const cardImg = p => p.thumbImage || p.cardImage || p.mainImage || p.thumbnail || (Array.isArray(p.images) && p.images[0]) || (Array.isArray(p.cuts) && p.cuts[0] && p.cuts[0].url) || '';
const img = u => u ? `${u}?v=${VERSION}` : '';
const hasTag = (p, t) => tags(p).some(x => norm(x) === norm(t));
const manualList = (p, field) => Array.isArray(p[field]) ? p[field] : [];
function queryKey(raw) {
  const s = String(raw || '').trim().toLowerCase().replace(/\s+/g, '');
  if (!s) return '';
  if (/^(미니|미니원피스|mini|minidress)$/.test(s)) return '미니원피스';
  if (/^(미디|미디원피스|midi|mididress)$/.test(s)) return '미디원피스';
  if (/^(롱|long|롱드레스|롱원피스|longdress|롱투피스)$/.test(s)) return '롱드레스';
  if (/^(a라인|에이라인|aline|a-line)$/.test(s)) return 'A라인';
  if (/^(슬림핏|슬림|slimfit)$/.test(s)) return '슬림핏';
  if (/^(럭셔리|luxury)$/.test(s)) return '럭셔리';
  if (/^(투피스|two-piece|twopiece|set|세트)$/.test(s)) return '투피스';
  if (/^(코스튬|costume)$/.test(s)) return '코스튬';
  if (/^(화이트룩|화이트|white|whitelook)$/.test(s)) return '화이트룩';
  if (/^(블랙룩|블랙|black|blacklook)$/.test(s)) return '블랙룩';
  if (/^(당일배송|당일발송|sameday|same-day)$/.test(s)) return '당일배송';
  if (/^(77가능|77size)$/.test(s)) return '77가능';
  if (/^(88가능|88size)$/.test(s)) return '88가능';
  if (/^(77\/88가능|7788가능)$/.test(s)) return '77/88가능';
  if (/^(블라우스|blouse|top)$/.test(s)) return '블라우스';
  if (/^(스커트|치마|skirt)$/.test(s)) return '스커트';
  return '';
}
function hasManualSearch(p, field, key) {
  if (!key) return false;
  return manualList(p, field).some(x => String(x).trim() === key);
}
function isManualSearchExcluded(p, raw) {
  return hasManualSearch(p, 'manualSearchExclude', queryKey(raw));
}
function isManualSearchIncluded(p, raw) {
  return hasManualSearch(p, 'manualSearchInclude', queryKey(raw));
}

const COLOR_SEARCH_GROUPS = {
  white: ['화이트', '아이보리', '크림', '크림베이지', '오프화이트', '백아이', '백아이보리', 'white', 'ivory', 'cream'],
  black: ['블랙', '검정', '검', 'black'],
  pink: ['핑크', '연핑', '체리핑크', '코랄핑크', 'pink'],
  blue: ['블루', '소라', '하늘', 'sky', 'blue'],
  red: ['레드', '빨강', 'red'],
  beige: ['베이지', '크림베이지', 'beige'],
  yellow: ['옐로우', '엘로우', '노랑', 'yellow'],
  mint: ['민트', 'mint'],
  gray: ['그레이', '회색', 'grey', 'gray'],
  brown: ['브라운', '모카', 'brown', 'mocha'],
  lavender: ['라벤더', '연보라', '보라', 'lavender', 'purple']
};

const STYLE_SEARCH_GROUPS = {
  '언발런스': ['언발런스', '언발란스', '언발', '비대칭', 'asymmetric', 'asymmetry'],
  '홀터넥': ['홀터넥', '홀터', 'halter', 'halterneck', 'halter neck'],
  '미디': ['미디', '미디원피스', 'midi'],
  '미니': ['미니', '미니원피스', 'mini'],
  '드레이프': ['드레이프', '드레이핑', 'drape', 'draped'],
  '레이스': ['레이스', '레이스터치', '레이스 터치', '레이스배색', '레이스트리밍', '레이스포인트', 'lace', 'lace trim', 'lace touch'],
  '자수': ['자수', 'embroidery', 'embroidered'],
  '오프숄더': ['오프숄더', '오프숄', '오프숄더넥', 'offshoulder', 'off-shoulder', 'off shoulder'],
  '원숄더': ['원숄더', '한쪽어깨', 'one shoulder', 'one-shoulder', 'oneshoulder'],
  '민소매': ['민소매', '나시', '슬리브리스', 'sleeveless', 'sleeveless top', 'tank'],
  '반소매': ['반소매', '반팔', '숏슬리브', 'short sleeve', 'short-sleeve', 'shortsleeve'],
  '긴소매': ['긴소매', '긴팔', '장소매', '롱슬리브', 'long sleeve', 'long-sleeve', 'longsleeve'],
  '탑': ['탑', '상의', '크롭탑', '크롭 탑', 'top', 'crop top', 'croptop'],
  '시스루': ['시스루', 'see-through', 'sheer'],
  '트위드': ['트위드', 'tweed'],
  '머메이드': ['머메이드', '머메이드핏', '머메이드라인', 'mermaid', 'mermaid fit'],
  '플레어': ['플레어', '플레어핏', 'flare', 'flared'],
  'A라인': ['A라인', '에이라인', 'a-line', 'aline'],
  'H라인': ['H라인', '에이치라인', 'h-line', 'hline'],
  '캉캉': ['캉캉', '캉캉스커트', 'tiered'],
  '프릴': ['프릴', '러플', 'frill', 'ruffle'],
  '리본': ['리본', '리본포인트', '리본 포인트', '빅리본', '보우', 'ribbon', 'bow', 'bow detail'],
  '셔링': ['셔링', '셔링포인트', '셔링 디테일', '주름셔링', 'shirr', 'shirring', 'ruched', 'ruched detail'],
  '슬릿': ['슬릿', '트임', 'slit'],
  '브이넥': ['브이넥', 'V넥', 'v-neck', 'vneck'],
  '스퀘어넥': ['스퀘어넥', '스퀘어 네크라인', 'square neck', 'squareneck'],
  '카라': ['카라', '카라넥', '카라 네크라인', '배색카라', '셔츠카라', '세일러카라', 'collar', 'collared'],
  '라운드넥': ['라운드넥', '라운드 네크라인', 'round neck', 'crew neck'],
  '하이넥': ['하이넥', '목폴라', '터틀넥', 'high neck', 'turtleneck'],
  '버튼': ['버튼', '단추', 'button'],
  '체인': ['체인', 'chain'],
  '비즈': ['비즈', '큐빅', '스톤', 'beads', 'beaded', 'cubic', 'stone'],
  '펄': ['펄', '진주', 'pearl'],
  '코르셋': ['코르셋', 'corset'],
  '홀': ['홀', '컷아웃', 'cutout', 'cut-out'],
  '망사': ['망사', 'mesh'],
  '새틴': ['새틴', 'satin'],
  '니트': ['니트', 'knit'],
  '쉬폰': ['쉬폰', 'chiffon'],
  '가죽': ['가죽', '레더', 'leather'],
  '벨트': ['벨트', 'belt'],
  '브로치': ['브로치', 'brooch'],
  '플리츠': ['플리츠', '주름', 'pleats', 'pleated'],
  '프린트': ['프린트', '나염', '나염프린트', '나염 프린트', '패턴', '패턴원단', '플라워프린트', '애니멀프린트', 'print', 'printed', 'pattern', 'patterned']
};
function styleSearchGroup(raw) {
  const s = String(raw || '').trim().toLowerCase().replace(/[\s\-_]/g, '');
  if (!s) return '';
  return Object.keys(STYLE_SEARCH_GROUPS).find(key => {
    const aliases = STYLE_SEARCH_GROUPS[key] || [];
    return aliases.some(word => String(word).toLowerCase().replace(/[\s\-_]/g, '') === s);
  }) || '';
}
function styleSearchText(p) {
  return norm([
    p.name, p.storeName, p.productName, p.seoName, p.category, p.length, p.fit,
    p.fabric, p.mainCopy, p.desc, p.description, p.recommend,
    ...(Array.isArray(p.points) ? p.points : []),
    ...(Array.isArray(p.tags) ? p.tags : []),
    ...(Array.isArray(p.styleTags) ? p.styleTags : []),
    ...(Array.isArray(p.fabricTags) ? p.fabricTags : []),
    ...(Array.isArray(p.sceneTags) ? p.sceneTags : []),
    ...(Array.isArray(p.searchKeywords) ? p.searchKeywords : [])
  ].filter(Boolean).join(' '));
}
function matchesStyleSearch(p, rawSearch) {
  const group = styleSearchGroup(rawSearch);
  if (!group) return null;
  const hay = styleSearchText(p);
  return STYLE_SEARCH_GROUPS[group].some(word => hay.includes(norm(word)));
}

function colorSearchGroup(raw) {
  const s = String(raw || '').trim().toLowerCase().replace(/\s+/g, '');
  if (/^(화이트룩|화이트|white|ivory|아이보리|크림|cream)$/.test(s)) return 'white';
  if (/^(블랙룩|블랙|black|검정|검)$/.test(s)) return 'black';
  if (/^(핑크|pink|연핑|체리핑크)$/.test(s)) return 'pink';
  if (/^(블루|blue|소라|하늘)$/.test(s)) return 'blue';
  if (/^(레드|red|빨강)$/.test(s)) return 'red';
  if (/^(베이지|beige)$/.test(s)) return 'beige';
  if (/^(옐로우|엘로우|yellow|노랑)$/.test(s)) return 'yellow';
  if (/^(민트|mint)$/.test(s)) return 'mint';
  if (/^(그레이|gray|grey|회색)$/.test(s)) return 'gray';
  if (/^(브라운|brown|모카|mocha)$/.test(s)) return 'brown';
  if (/^(라벤더|lavender|보라|purple|연보라)$/.test(s)) return 'lavender';
  return '';
}
function ownColorText(p) {
  const exactColorTags = [];
  const allAliases = Object.values(COLOR_SEARCH_GROUPS).flat().map(x => norm(x));
  [ ...(p.colorTags || []), ...(p.tags || []) ].forEach(tag => {
    const t = String(tag || '').trim();
    const nt = norm(t).replace(/\s+/g, '');
    if (allAliases.some(a => nt === norm(a).replace(/\s+/g, ''))) exactColorTags.push(t);
  });
  return norm([
    p.color,
    p.mainColor,
    p.colorName,
    p.optionColor,
    p.optionName,
    p.displayColor,
    p.name,
    p.storeName,
    p.productName,
    p.seoName,
    ...(Array.isArray(p.colorOptions) ? p.colorOptions : []),
    ...exactColorTags
  ].filter(Boolean).join(' '));
}
function matchesColorSearch(p, rawSearch) {
  const group = colorSearchGroup(rawSearch);
  if (!group) return null;
  const hay = ownColorText(p);
  if (!hay) return false;
  return COLOR_SEARCH_GROUPS[group].some(word => hay.includes(norm(word)));
}
const isNew = p => !!p.new || !!p.isNew || hasTag(p, 'NEW');
const SILHOUETTE_1012_LUXURY_CODES = ['S1012001B', 'S1012001K', 'S1012001P', 'S1012002B', 'S1012002V'];
const SILHOUETTE_1012_LUXURY_SET = new Set(SILHOUETTE_1012_LUXURY_CODES);
const SILHOUETTE_HOME_LUXURY_CODES = ['S92901V', 'S93001', 'S92902W'];
const SILHOUETTE_HOME_LUXURY_SET = new Set(SILHOUETTE_HOME_LUXURY_CODES);
const isLuxuryNew929Product = p => p.sourceInfo === 'NICE_1216' && p.supplier !== '티아라';
const isSeptemberNewProduct = p => p.collection === 'SEPTEMBER_NEW' || hasTag(p, '9월신상');
const isAugustNewProduct = p => p.collection === 'AUGUST_NEW' || hasTag(p, '8월신상');
const isJulyNewProduct = p => p.collection === 'JULY_NEW' || hasTag(p, '7월신상');
const isRecentNewProduct = p => isSeptemberNewProduct(p) || isAugustNewProduct(p) || isJulyNewProduct(p);
const isTiaraOctoberNewProduct = p => (p.sourceInfo === 'NICE_1107' && p.supplier === '티아라') || p.collection === 'TIARA_20261020' || (p.sourceInfo === 'NICE_1018' && p.supplier === '티아라') || p.collection === 'TIARA_20261001' || p.sourceInfo === 'product/tiara1001';
const isNewArrivalProduct = p => p.sourceInfo !== 'ANC_26FW4' && (p.sourceInfo === 'JESSICA_WINTER_2026' || p.sourceInfo === 'NICE_1107' || isTiaraOctoberNewProduct(p) || isSeptemberNewProduct(p) || isAugustNewProduct(p));
const isCurrentNewProduct = p => CURRENT_NEW_CODES.includes(codeOf(p));
const isBest = p => isJulyNewProduct(p) ? false : (!!p.best || !!p.isBest || !!p.bestItem || !!p.isPopular || hasTag(p, 'BEST') || !!p.mainDisplay || !!p.featured);
const vipCode = () => String.fromCharCode(...VIP_CODE_CHARS);
const vipUntil = () => Number(localStorage.getItem(VIP_STORAGE_KEY) || 0);
const isVipActive = () => vipUntil() > Date.now();
const setVipActive = () => localStorage.setItem(VIP_STORAGE_KEY, String(Date.now() + VIP_TTL_MS));
const clearVip = () => localStorage.removeItem(VIP_STORAGE_KEY);
const visibleToAudience = p => (isVipActive() || p.vipOnly !== true) && !!mainImg(p);
const isAnkProduct = p => /^ANC-/.test(codeOf(p));
function isCurrentAnkProduct(p) {
  const match = codeOf(p).match(/^ANC-(\d{4})$/);
  if (!match) return false;
  const no = Number(match[1]);
  return no >= 5001 && no <= 5180;
}
function ancNumericValue(value) {
  const raw = String(value ?? '').trim();
  if (!raw || raw === '-') return null;
  const match = raw.replace(/,/g, '').match(/-?\d+(?:\.\d+)?/);
  return match ? Number(match[0]) : null;
}
function ancFormatValue(value) {
  if (value === null || value === undefined || !Number.isFinite(Number(value))) return '-';
  const n = Number(value);
  return Number.isInteger(n) ? String(n) : String(Math.round(n * 10) / 10);
}
function ancRowValue(row, patterns) {
  if (!row || typeof row !== 'object') return '';
  const key = Object.keys(row).find(k => patterns.some(re => re.test(String(k))));
  return key ? row[key] : '';
}
function ancSourceRow(rows, sizeNo, alpha) {
  return (rows || []).find(row => {
    const value = ancRowValue(row, [/사이즈/i, /^size$/i]);
    const text = String(value || '').trim().toUpperCase();
    return text.includes(String(sizeNo)) || text === alpha || text.startsWith(alpha + '(');
  }) || null;
}
const ANC_MEASURED_DATA = {
  'ANC-5001': { length:'84', sleeve:'42', chest:['39','41.5','44'], waist:['30','32.5','35'], hip:['-','-','-'], material:'폴리혼방+망사', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5004': { length:'80-83', sleeve:'45', chest:['39','41.5','44'], waist:['30','32.5','35'], hip:['38','40.5','43'], material:'폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5005': { length:'82', sleeve:'61', chest:['39','41.5','44'], waist:['30','32.5','35'], hip:['-','-','-'], material:'레이스+폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5008': { length:'85', sleeve:'43', chest:['40','42.5','45'], waist:['31','33.5','36'], hip:['40','42.5','45'], material:'폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5011': { length:'80', sleeve:'42', chest:['39','41.5','44'], waist:['30','32.5','35'], hip:['-','-','-'], material:'폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼', note:'같은 디자인 다른 컬러 5043' },
  'ANC-5016': { length:'83', sleeve:'41', chest:['39','41.5','44'], waist:['30','32.5','35'], hip:['-','-','-'], material:'레이스+망사', stretch:'좋음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5020': { length:'97', sleeve:'56', chest:['40','42.5','45'], waist:['30','32.5','35'], hip:['40','42.5','45'], material:'폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5021': { length:'80', sleeve:'40', chest:['38','40.5','43'], waist:['30','32.5','35'], hip:['40','42.5','45'], material:'폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5022': { length:'84', sleeve:'42', chest:['39','41.5','44'], waist:['30','32.5','35'], hip:['-','-','-'], material:'폴리혼방+망사', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5025': { length:'80', sleeve:'42', chest:['39','41.5','44'], waist:['30','32.5','35'], hip:['-','-','-'], material:'레이스+폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5029': { length:'84', sleeve:'43', chest:['37','39.5','42'], waist:['29','31.5','34'], hip:['-','-','-'], material:'레이스+망사', stretch:'좋음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5030': { length:'83', sleeve:'44', chest:['39','41.5','44'], waist:['31','33.5','36'], hip:['41','43.5','46'], material:'레이스+폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'시스루(상)', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5031': { length:'80-83', sleeve:'45', chest:['39','41.5','44'], waist:['30','32.5','35'], hip:['38','40.5','43'], material:'폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5032': { length:'80', sleeve:'43', chest:['38','40.5','43'], waist:['30','32.5','35'], hip:['-','-','-'], material:'폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5033': { length:'80', sleeve:'42', chest:['39','41.5','44'], waist:['31','33.5','36'], hip:['-','-','-'], material:'폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5035': { length:'80', sleeve:'56', chest:['38','40.5','43'], waist:['29','31.5','34'], hip:['-','-','-'], material:'레이스+폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5039': { length:'80', sleeve:'40', chest:['38','40.5','43'], waist:['30','32.5','35'], hip:['40','42.5','45'], material:'폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5040': { length:'83', sleeve:'41', chest:['39','41.5','44'], waist:['30','32.5','35'], hip:['-','-','-'], material:'망사+폴리혼방', stretch:'좋음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5041': { length:'84', sleeve:'43', chest:['39','41.5','44'], waist:['29','31.5','34'], hip:['37','39.5','42'], material:'레이스', stretch:'있음', cap:'있음', lining:'있음', see:'있음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5043': { length:'78', sleeve:'42', chest:['38','40.5','43'], waist:['30','32.5','35'], hip:['-','-','-'], material:'폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5050': { length:'82', sleeve:'61', chest:['39','41.5','44'], waist:['30','32.5','35'], hip:['-','-','-'], material:'레이스+폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5051': { length:'85', sleeve:'44', chest:['38','40.5','43'], waist:['30','32.5','35'], hip:['40','42.5','45'], material:'레이스+폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'시스루(상)', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5056': { length:'85', sleeve:'48', chest:['39','41.5','44'], waist:['30','32.5','35'], hip:['40','42.5','45'], material:'레이스+폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5060': { length:'78', sleeve:'44', chest:['40','42.5','45'], waist:['31','33.5','36'], hip:['-','-','-'], material:'폴리혼방', stretch:'약간', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5062': { length:'85', sleeve:'44', chest:['38','40.5','43'], waist:['30','32.5','35'], hip:['40','42.5','45'], material:'레이스+폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'시스루(상)', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5063': { length:'81', sleeve:'42', chest:['39','40.5','43'], waist:['30','32.5','35'], hip:['-','-','-'], material:'폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5069': { length:'83', sleeve:'41', chest:['40','42.5','45'], waist:['30','32.5','35'], hip:['40','42.5','45'], material:'폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5070': { length:'84', sleeve:'60', chest:['39','41.5','44'], waist:['30','32.5','35'], hip:['-','-','-'], material:'레이스+폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5071': { length:'앞82-116 / 뒤90-98', sleeve:'43', chest:['39','41.5','44'], waist:['30','32.5','35'], hip:['40','42.5','45'], material:'폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼', note:'언밸런스 앞/뒤 총길이' },
  'ANC-5073': { length:'80', sleeve:'40', chest:['38','40.5','43'], waist:['30','32.5','35'], hip:['40','42.5','45'], material:'폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼', note:'같은 디자인 다른 컬러 5021' },
  'ANC-5075': { length:'80', sleeve:'56', chest:['38','40.5','43'], waist:['29','31.5','34'], hip:['-','-','-'], material:'폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5077': { length:'80', sleeve:'40', chest:['39','41.5','44'], waist:['30','32.5','35'], hip:['40','42.5','45'], material:'폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5078': { length:'83', sleeve:'43', chest:['39','40.5','44'], waist:['30','32.5','35'], hip:['-','-','-'], material:'망사+폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5080': { length:'85', sleeve:'44', chest:['38','40.5','43'], waist:['30','32.5','35'], hip:['40','42.5','45'], material:'레이스+폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'시스루(상)', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5090': { length:'84', sleeve:'45', chest:['38','40.5','43'], waist:['30','32.5','35'], hip:['-','-','-'], material:'망사+레이스', stretch:'좋음', cap:'있음', lining:'있음', see:'있음', thickness:'보통', zipper:'뒷지퍼' },
  'ANC-5093': { length:'83', sleeve:'41', chest:['40','42.5','45'], waist:['30','32.5','35'], hip:['40','42.5','45'], material:'폴리혼방', stretch:'있음', cap:'있음', lining:'있음', see:'없음', thickness:'보통', zipper:'뒷지퍼' }
};

function normalizeCurrentAnkProduct(p) {
  if (!isCurrentAnkProduct(p) || p.sourceInfo === 'ANC_26FW4') return p;

  const measured = ANC_MEASURED_DATA[codeOf(p)];
  if (measured) {
    const sizes = ['55(S)', '66(M)', '77(L)'];
    p.size = '55(S) / 66(M) / 77(L)';
    p.sizeInfo = p.size;
    p.sizeTags = ['55', '66', '77'];
    p.size77Available = true;
    p.size88Available = false;
    p.measurementInfo = '실측 단위 cm / 측정방법에 따라 1~2cm 오차 가능';
    p.material = measured.material;
    p.fabric = measured.material;
    p.stretch = measured.stretch;
    p.cap = measured.cap;
    p.lining = measured.lining;
    p.see = measured.see;
    p.thickness = measured.thickness;
    p.zipper = measured.zipper;
    p.sizeTables = [{
      title: '사이즈 정보',
      columns: ['사이즈', '총길이', '소매길이', '가슴단면', '허리단면', '힙단면'],
      rows: sizes.map((size, i) => ({
        '사이즈': size,
        '총길이': measured.length,
        '소매길이': measured.sleeve,
        '가슴단면': measured.chest[i],
        '허리단면': measured.waist[i],
        '힙단면': measured.hip[i]
      }))
    }];
    p.wearTables = [{
      title: '착용 정보',
      items: {
        '소재': measured.material,
        '신축성': measured.stretch,
        '캡여부': measured.cap,
        '안감': measured.lining,
        '비침': measured.see,
        '두께감': measured.thickness,
        '지퍼': measured.zipper
      }
    }];
    return p;
  }

  const sourceTables = Array.isArray(p.sizeTables) ? p.sizeTables : [];
  const sourceRows = sourceTables.flatMap(group => Array.isArray(group && group.rows) ? group.rows : []);
  const base55 = ancSourceRow(sourceRows, 55, 'S');

  const specs = [
    { sizeNo: 55, alpha: 'S', step: 0 },
    { sizeNo: 66, alpha: 'M', step: 1 },
    { sizeNo: 77, alpha: 'L', step: 2 }
  ];
  const read = (row, type) => {
    const map = {
      total: [/총장/i, /총길이/i, /기장/i, /^length$/i],
      sleeve: [/소매/i, /팔길이/i, /^sleeve$/i],
      chest: [/가슴/i, /^chest$/i, /^bust$/i],
      waist: [/허리/i, /^waist$/i],
      hip: [/힙/i, /^hip$/i]
    };
    return ancRowValue(row, map[type]);
  };
  const calculated = (type, step) => {
    if (!base55) return '-';
    const base = ancNumericValue(read(base55, type));
    if (base === null) return '-';
    if (type === 'total' || type === 'sleeve') return ancFormatValue(base);
    return ancFormatValue(base + (2.5 * step));
  };
  const valueFor = (row, type, step) => {
    const actual = ancNumericValue(read(row, type));
    if (actual !== null) return ancFormatValue(actual);
    return calculated(type, step);
  };

  const rows = specs.map(spec => {
    const actualRow = ancSourceRow(sourceRows, spec.sizeNo, spec.alpha);
    return {
      '사이즈': `${spec.sizeNo}(${spec.alpha})`,
      '총길이': valueFor(actualRow, 'total', spec.step),
      '소매길이': valueFor(actualRow, 'sleeve', spec.step),
      '가슴단면': valueFor(actualRow, 'chest', spec.step),
      '허리단면': valueFor(actualRow, 'waist', spec.step),
      '힙단면': valueFor(actualRow, 'hip', spec.step)
    };
  });

  p.size = '55(S) / 66(M) / 77(L)';
  p.sizeInfo = '55(S) / 66(M) / 77(L)';
  p.sizeTags = ['55', '66', '77'];
  p.size77Available = true;
  p.size88Available = false;
  p.sizeTables = [{
    title: '실측',
    columns: ['사이즈', '총길이', '소매길이', '가슴단면', '허리단면', '힙단면'],
    rows
  }];

  if (!Array.isArray(p.wearTables) || !p.wearTables.length) {
    p.wearTables = [{
      title: '착용 정보',
      items: {
        '소재': safeText(p.fabric || p.material) || '-',
        '신축성': safeText(p.stretch) || '-',
        '캡여부': safeText(p.cap) || '-',
        '안감': safeText(p.lining) || '-',
        '비침': safeText(p.see) || '-',
        '두께감': safeText(p.thickness) || '-',
        '지퍼': safeText(p.zipper) || '-'
      }
    }];
  }
  return p;
}
const isJuneFinalNewProduct = p => /^S\d{3}$/.test(codeOf(p)) || /^GINI-/.test(codeOf(p)) || COLLECTION_A_EXTRA_CODES.includes(codeOf(p));
const isMiniDressEditProduct = p => {
  const text = productText(p);
  return p.category === 'MINI' || p.length === '미니' || hasTag(p, 'MINI') || /미니원피스|미니 드레스|mini dress/i.test(text);
};
function isJiniProduct(p) {
  return /^GINI-/.test(codeOf(p)) || /지니|Jini|GINI/i.test(supplierText(p));
}
const COLLECTION_E_EXCLUDED_CODES = new Set([
  'TIA-S757', 'TIA-S768', 'TIA-S769', 'TIA-S770', 'TIA-S771', 'TIA-S772',
  'N260167', 'N260168', 'N260217', 'N260125', 'N260147', 'N260154'
]);
const isPlusFitEditProduct = p => (isSize77Available(p) || isSize88Available(p))
  && !isJessicaProduct(p)
  && !isJiniProduct(p)
  && !isTiaraProduct(p)
  && !COLLECTION_E_EXCLUDED_CODES.has(codeOf(p));
const isOnepieceProduct = p => /원피스|dress/i.test([p.name, p.storeName, p.productName, p.seoName, p.category, p.collectionName, ...(p.tags || [])].join(' '));
const isLuxuryCandidate = p => {
  if (p.isLuxury === true) return true;
  if (p.isLuxury === false) return false;
  const price = Number(p.price || 0);
  if (!price) return false;
  const category = String(p.category || '').toUpperCase();
  const text = productText(p);
  if (category === 'TWO PIECE' || /\ud22c\ud53c\uc2a4|set|two/i.test(text)) return price >= 130000;
  if (category === 'TOP' || /\ube14\ub77c\uc6b0\uc2a4|\uc0c1\uc758|\ub2c8\ud2b8|\uac00\ub514\uac74|top|blouse/i.test(text)) return price >= 60000;
  if (category === 'SKIRT' || /\uc2a4\ucee4\ud2b8|skirt/i.test(text)) return price >= 60000;
  if (isOnepieceProduct(p) || ['MINI', 'MIDI', 'LONG', '\ub871\ub4dc\ub808\uc2a4'].includes(category)) return price >= 100000;
  return false;
};
function cleanText(value, fallback = '') {
  let text = String(value || fallback || '').trim();
  INTERNAL_WORDS.forEach(word => {
    text = text.replace(new RegExp(word, 'gi'), 'NICE');
  });
  text = text
    .replace(/NICE\s*2026\s*봄\s*라인\s*/gi, '새 시즌 ')
    .replace(/NICE\s*2026\s*봄\s*생산중\s*신상/gi, '입고 예정 신상')
    .replace(/NICE\s*신상/gi, '신상')
    .replace(/\s{2,}/g, ' ')
    .trim();
  return text || fallback;
}

const FALLBACK_LOCALIZE = {
  en: {
    '아이보리':'Ivory','화이트':'White','블랙':'Black','핑크':'Pink','소라':'Sky Blue','민트':'Mint','베이지':'Beige','그레이':'Gray','레드':'Red','네이비':'Navy','블루':'Blue','와인':'Wine','카키':'Khaki','브라운':'Brown','크림':'Cream','옐로우':'Yellow',
    '롱드레스':'Long Dress','롱원피스':'Long Dress','미디원피스':'Midi Dress','미니원피스':'Mini Dress','원피스':'Dress','투피스':'Two-Piece','블라우스':'Blouse','스커트':'Skirt','탑':'Top',
    '레이스':'Lace','브이넥':'V-neck','오프숄더':'Off-shoulder','홀터':'Halter','홀터넥':'Halter Neck','슬림':'Slim','슬림핏':'Slim Fit','플레어':'Flare','머메이드':'Mermaid','셔링':'Shirring','러플':'Ruffle','리본':'Ribbon','리본라인':'Ribbon Line','비즈':'Beads','비즈라인':'Beaded Line','시스루':'Sheer','새틴':'Satin','체크':'Check','스트라이프':'Stripe','플리츠':'Pleats','골드버튼':'Gold Button','버튼':'Button','자수':'Embroidery','로즈자수':'Rose Embroidery','언발':'Asymmetric','크롭':'Cropped','하이웨스트':'High-waist','컷아웃':'Cut-out','커버업':'Cover-up',
    '고급':'Luxury','럭셔리':'Luxury','파티룩':'Party Look','방송룩':'Broadcast Look','무대의상':'Stage Outfit','클럽룩':'Club Look','데이트룩':'Date Look','촬영룩':'Photo Look',
    '미니':'Mini','미디':'Midi','롱':'Long','정보 대기':'Ask','확인 예정':'Ask','문의':'Ask','가능':'Available','있음':'Yes','없음':'No','보통':'Regular','좋음':'Good','약간':'Light'
  },
  zh: {
    '아이보리':'象牙白','화이트':'白色','블랙':'黑色','핑크':'粉色','소라':'天蓝色','민트':'薄荷色','베이지':'米色','그레이':'灰色','레드':'红色','네이비':'藏青色','블루':'蓝色','와인':'酒红色','카키':'卡其色','브라운':'棕色','크림':'奶油色','옐로우':'黄色',
    '롱드레스':'长款礼服','롱원피스':'长款连衣裙','미디원피스':'中长连衣裙','미니원피스':'迷你连衣裙','원피스':'连衣裙','투피스':'套装','블라우스':'衬衫','스커트':'半身裙','탑':'上衣',
    '레이스':'蕾丝','브이넥':'V领','오프숄더':'露肩','홀터':'挂脖','홀터넥':'挂脖','슬림':'修身','슬림핏':'修身版型','플레어':'伞摆','머메이드':'鱼尾','셔링':'褶皱','러플':'荷叶边','리본':'蝴蝶结','리본라인':'蝴蝶结线条','비즈':'珠饰','비즈라인':'珠饰线条','시스루':'透视','새틴':'缎面','체크':'格纹','스트라이프':'条纹','플리츠':'百褶','골드버튼':'金色纽扣','버튼':'纽扣','자수':'刺绣','로즈자수':'玫瑰刺绣','언발':'不规则','크롭':'短款','하이웨스트':'高腰','컷아웃':'镂空','커버업':'罩衫',
    '고급':'高级','럭셔리':'高级','파티룩':'派对造型','방송룩':'直播造型','무대의상':'舞台服','클럽룩':'夜店风','데이트룩':'约会造型','촬영룩':'拍摄造型',
    '미니':'迷你','미디':'中长','롱':'长款','정보 대기':'咨询','확인 예정':'咨询','문의':'咨询','가능':'可用','있음':'有','없음':'无','보통':'普通','좋음':'好','약간':'略有'
  },
  ja: {
    '아이보리':'アイボリー','화이트':'ホワイト','블랙':'ブラック','핑크':'ピンク','소라':'スカイブルー','민트':'ミント','베이지':'ベージュ','그레이':'グレー','레드':'レッド','네이비':'ネイビー','블루':'ブルー','와인':'ワイン','카키':'カーキ','브라운':'ブラウン','크림':'クリーム','옐로우':'イエロー',
    '롱드레스':'ロングドレス','롱원피스':'ロングワンピース','미디원피스':'ミディワンピース','미니원피스':'ミニワンピース','원피스':'ワンピース','투피스':'ツーピース','블라우스':'ブラウス','스커트':'スカート','탑':'トップス',
    '레이스':'レース','브이넥':'Vネック','오프숄더':'オフショルダー','홀터':'ホルター','홀터넥':'ホルターネック','슬림':'スリム','슬림핏':'スリムフィット','플레어':'フレア','머메이드':'マーメイド','셔링':'シャーリング','러플':'ラッフル','리본':'リボン','리본라인':'リボンライン','비즈':'ビーズ','비즈라인':'ビーズライン','시스루':'シアー','새틴':'サテン','체크':'チェック','스트라이프':'ストライプ','플리츠':'プリーツ','골드버튼':'ゴールドボタン','버튼':'ボタン','자수':'刺繍','로즈자수':'ローズ刺繍','언발':'アシンメトリー','크롭':'クロップド','하이웨스트':'ハイウエスト','컷아웃':'カットアウト','커버업':'カバーアップ',
    '고급':'ラグジュアリー','럭셔리':'ラグジュアリー','파티룩':'パーティールック','방송룩':'配信用ルック','무대의상':'ステージ衣装','클럽룩':'クラブルック','데이트룩':'デートルック','촬영룩':'撮影ルック',
    '미니':'ミニ','미디':'ミディ','롱':'ロング','정보 대기':'お問い合わせ','확인 예정':'お問い合わせ','문의':'お問い合わせ','가능':'対応','있음':'あり','없음':'なし','보통':'普通','좋음':'良い','약간':'少し'
  }
};
function localizeKoreanText(text) {
  const raw = cleanText(text || '');
  if (!raw) return '';
  if (LANG === 'ko' || !/[가-힣]/.test(raw)) return raw;
  const dict = FALLBACK_LOCALIZE[LANG] || {};
  let out = raw;
  Object.keys(dict).sort((a, b) => b.length - a.length).forEach(k => {
    out = out.replaceAll(k, dict[k]);
  });
  out = out
    .replace(/\s*\/\s*/g, ' / ')
    .replace(/\s{2,}/g, ' ')
    .replace(/[가-힣]+/g, '')
    .replace(/\s{2,}/g, ' ')
    .replace(/\s+([,/])/g, '$1')
    .replace(/([,/])\s+/g, '$1 ')
    .trim();
  return out || raw.replace(/[가-힣]+/g, '').trim() || t('ask');
}
function localizedFallbackDescription(p, field) {
  if (LANG === 'ko') return '';
  const color = localizeKoreanText(p.color || (Array.isArray(p.colors) ? p.colors.join(' / ') : ''));
  const length = localizeKoreanText(p.length || '');
  const name = localizeKoreanText(p.name || p.productName || p.storeName || '');
  if (LANG === 'en') return `${name || 'Selected style'} from NICE. Please send the product code to check stock, size, and fitting availability.`;
  if (LANG === 'zh') return `${name || 'NICE精选款'}。请发送商品代码，我们会为您确认库存、尺码和试穿情况。`;
  if (LANG === 'ja') return `${name || 'NICEセレクト'}。商品コードを送っていただければ、在庫・サイズ・試着可否をご案内します。`;
  return [color, length, name].filter(Boolean).join(' ');
}


function displayName(p) {
  return cleanText(localizedProductValue(p, 'name') || localizedProductValue(p, 'storeName') || localizedProductValue(p, 'productName') || p.code, p.code);
}
function displayCode(p) {
  return cleanText(p.customerCode || p.code || '');
}
function sizeSummary(p) {
  return simpleSize(p);
}
function displayColors(p) {
  const colors = localizedProductArray(p, 'colors').map(cleanText).filter(Boolean);
  return colors.length ? colors.join(' / ') : safeText(localizedProductValue(p, 'color'));
}
function sizeDetail(p) {
  const size = localizeKoreanText(cleanText(p.size || ''));
  const info = localizeKoreanText(cleanText(p.sizeInfo || ''));
  if (!safeText(info)) return safeText(size) || t('ask');
  if (size && info && size !== info) return `${size} / ${info}`;
  return size || info || t('ask');
}
function money(n) {
  if (n === null || n === undefined || n === '') return t('priceInquiry');
  const value = Number(String(n).replace(/[^0-9.-]/g, ''));
  if (!Number.isFinite(value) || value <= 0) return t('priceInquiry');
  if (LANG === 'ko') return value.toLocaleString('ko-KR') + '원';
  return '₩' + value.toLocaleString('en-US');
}
function safeText(value) {
  const text = cleanText(value || '');
  if (!text || /확인\s*필요|확인필요|검수\s*필요|검수필요|추정|사진\s*기준|거래처|입고표|상품택|확정|경쟁사\s*참고|경쟁사/i.test(text)) return '';
  return text;
}
function t(key, vars = {}) {
  const text = (I18N[LANG] && I18N[LANG][key]) || I18N.ko[key] || key;
  return Object.entries(vars).reduce((out, [k, v]) => out.replaceAll(`{${k}}`, v || ''), text);
}

function localizedProductValue(p, field, fallback = '') {
  if (LANG === 'ko') return p[field] || fallback || '';
  const tr = p && p.translations && p.translations[LANG] ? p.translations[LANG] : null;
  const value = tr && tr[field] ? tr[field] : '';
  if (value && !/[가-힣]/.test(String(value))) return value;
  if (['desc', 'description', 'mainCopy', 'recommend'].includes(field)) return localizedFallbackDescription(p, field);
  const source = p && p[field] ? p[field] : fallback;
  return localizeKoreanText(source || fallback || '');
}
function localizedProductArray(p, field) {
  if (LANG === 'ko') return Array.isArray(p[field]) ? p[field] : [];
  const tr = p && p.translations && p.translations[LANG] ? p.translations[LANG] : null;
  if (tr && Array.isArray(tr[field])) return tr[field].filter(x => !/[가-힣]/.test(String(x)));
  return Array.isArray(p[field]) ? p[field].map(localizeKoreanText).filter(Boolean) : [];
}
function localizedSizeTables(p) {
  if (LANG === 'ko') return Array.isArray(p.sizeTables) ? p.sizeTables : [];
  const tr = p && p.translations && p.translations[LANG] ? p.translations[LANG] : null;
  return tr && Array.isArray(tr.sizeTables) ? tr.sizeTables : [];
}
function localizedWearTables(p) {
  if (LANG === 'ko') return Array.isArray(p.wearTables) ? p.wearTables : [];
  const tr = p && p.translations && p.translations[LANG] ? p.translations[LANG] : null;
  return tr && Array.isArray(tr.wearTables) ? tr.wearTables : [];
}
function localizedSizeBadge(text) {
  if (!text) return '';
  if (LANG === 'en') return text.replace('가능',' available');
  if (LANG === 'zh') return text.replace('가능','可穿');
  if (LANG === 'ja') return text.replace('가능','対応');
  return text;
}
function localizedLabelText(text) {
  if (text === '럭셔리') return t('luxury');
  if (/77|88/.test(text)) return localizedSizeBadge(text);
  return localizeKoreanText(text);
}
function filterLabel(key) {
  return (FILTER_LABELS[LANG] && FILTER_LABELS[LANG][key]) || LABEL[key] || key;
}
function quickLabel(key) {
  return (QUICK_LABELS[LANG] && QUICK_LABELS[LANG][key]) || key;
}
function localizedCollection(c) {
  const descMap = {
    SEPTEMBER_NEW: 'collectionSeptember',
    AUGUST_NEW: 'collectionAugust',
    JULY_NEW: 'collectionJuly',
    A: 'collectionA',
    B: 'collectionB',
    C: 'collectionC',
    D: 'collectionD',
    E: 'collectionE'
  };
  return { ...c, desc: t(descMap[c.key] || 'collectionC') };
}
function setLanguage(nextLang) {
  if (!I18N[nextLang]) return;
  LANG = nextLang;
  localStorage.setItem(LANG_STORAGE_KEY, LANG);
  updateStaticLanguage();
  buildLangSwitcher();
  buildQuick();
  buildChips();
  render();
}
function buildLangSwitcher() {
  if (!langSwitcher) return;
  langSwitcher.innerHTML = LANGS.map(lang => `<button class="lang-chip ${lang.code === LANG ? 'on' : ''}" type="button" data-lang="${lang.code}">${lang.label}</button>`).join('');
}
function updateStaticLanguage() {
  document.documentElement.lang = LANG === 'zh' ? 'zh-Hans' : LANG;
  if (q) q.placeholder = t('searchPlaceholder');
  const vipTitle = $('.vip-top h2');
  const vipDesc = $('.vip-panel > p');
  const vipCancel = $('#vipCancel');
  const vipSubmit = $('#vipSubmit');
  if (vipTitle) vipTitle.textContent = t('vipTitle');
  if (vipDesc) vipDesc.textContent = t('vipDesc');
  if (vipInput) vipInput.placeholder = t('vipPlaceholder');
  if (vipCancel) vipCancel.textContent = t('cancel');
  if (vipSubmit) vipSubmit.textContent = t('verify');
}
function detailPriceBlock(p) {
  if (p.price) {
    const prefix = isSetProduct(p) ? '<span class="price-prefix detail-set-prefix">SET</span>' : '';
    return `<div class="detail-price">${prefix}${money(p.price)}</div>`;
  }
  return `<div class="detail-price price-inquiry"><strong>${t('priceInquiry')}</strong><span>${t('priceInquiryNote')}</span></div>`;
}
function simpleSize(p) {
  const size = safeText(p.size);
  if (size) return localizeKoreanText(size);
  const info = safeText(p.sizeInfo);
  if (!info) return t('ask');
  return localizeKoreanText(info.split('/')[0].trim()) || t('ask');
}
function publicPoints(p) {
  const seen = new Set();
  const productPoints = localizedProductArray(p, 'points');
  const base = productPoints.length
    ? productPoints
    : [localizedProductValue(p, 'mainCopy'), localizedProductValue(p, 'desc'), localizedProductValue(p, 'description'), `${localizedProductValue(p, 'color')} ${localizedProductValue(p, 'length')} ${localizedProductValue(p, 'fit')}`];
  return base
    .map(x => safeText(x))
    .map(x => x
      .replace(/매장 피팅 후[^.。]*[.。]?/g, '')
      .replace(/피팅\s*상담\s*권장/g, '')
      .replace(/사이즈\s*상담\s*권장/g, '')
      .replace(/\s{2,}/g, ' ')
      .trim())
    .filter(x => !/피팅|상담|권장/.test(x))
    .filter(Boolean)
    .filter(x => {
      const key = norm(x);
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .slice(0, 3);
}
function recommendLine(p) {
  const text = safeText(localizedProductValue(p, 'recommend'))
    || `${localizedProductValue(p, 'length') || ''} ${p.category || 'dress'} ${LANG === 'ko' ? '를 데이트, 모임, 촬영룩으로 활용하기 좋습니다.' : 'is recommended for dates, gatherings, and shoots.'}`;
  return text.split(/[.!。]/)[0].replace(/추천$/, '추천').trim() + '.';
}
function cleanDetailText(text) {
  return safeText(text)
    .replace(/NICE\s*(컬렉션|셀렉션)/gi, '엄선한')
    .replace(/나이스\s*(컬렉션|셀렉션)/g, '엄선한')
    .replace(/매장 피팅 후[^.。]*[.。]?/g, '')
    .replace(/과하지 않은 포인트로 사진발과 착용 분위기를 함께 살려주며[,]?/g, '')
    .replace(/피팅\s*상담\s*권장/g, '')
    .replace(/사이즈\s*상담\s*권장/g, '')
    .replace(/카카오톡으로[^.。]*[.。]?/g, '')
    .replace(/구성별\s*가격\s*[:：][^\n]*/g, '')
    .replace(/\s*상품입니다\.?$/g, ' 상품입니다.')
    .replace(/\s{2,}/g, ' ')
    .replace(/[,\s]+$/g, '')
    .trim();
}
function shortDescription(p) {
  const source = safeText(localizedProductValue(p, 'desc') || localizedProductValue(p, 'description') || localizedProductValue(p, 'mainCopy'))
    || `${safeText(localizedProductValue(p, 'color')) || 'NICE'} ${safeText(localizedProductValue(p, 'fit')) || 'style'}`;
  const cleaned = cleanDetailText(source);
  const sentences = cleaned.split(/(?<=[.!?。])\s+/).filter(Boolean).slice(0, 2);
  return sentences.length ? sentences.join(' ') : cleaned;
}
function detailLeadCopy(p) {
  const color = displayColors(p);
  const fit = safeText(localizedProductValue(p, 'fit'));
  const length = safeText(localizedProductValue(p, 'length') || p.category);
  const mood = [color, fit, length].filter(Boolean).slice(0, 3).join(' · ');
  const base = shortDescription(p);
  if (base) return base;
  return mood || 'NICE selected style';
}
function detailHighlightItems(p) {
  const out = [];
  const seen = new Set();
  const add = value => {
    const v = safeText(value).trim();
    const key = norm(v).replace(/[\s·,./\-()]+/g, '');
    if (!v || !key || seen.has(key)) return;
    seen.add(key);
    out.push(v);
  };

  const color = displayColors(p);
  if (color && color !== t('ask') && color !== '문의') add(color);

  const hay = norm([
    p.name, p.storeName, p.productName, p.seoName, p.category, p.length, p.fit, p.fabric,
    ...(Array.isArray(p.tags) ? p.tags : []),
    ...(Array.isArray(p.styleTags) ? p.styleTags : []),
    ...(Array.isArray(p.fabricTags) ? p.fabricTags : []),
    ...(Array.isArray(p.searchKeywords) ? p.searchKeywords : [])
  ].filter(Boolean).join(' '));

  const featureGroups = [
    ['오프숄더', ['오프숄더','off shoulder','off-shoulder']],
    ['원숄더', ['원숄더','one shoulder','one-shoulder']],
    ['홀터넥', ['홀터넥','홀터','halter']],
    ['타이넥', ['타이넥','타이 네크라인','tie neck','tie-neck']],
    ['스퀘어넥', ['스퀘어넥','square neck']],
    ['브이넥', ['브이넥','v넥','v-neck']],
    ['카라', ['카라','collar']],
    ['랩셔링', ['랩셔링']],
    ['셔링', ['셔링','shirring','ruched']],
    ['드레이프', ['드레이프','드레이핑','drape']],
    ['리본', ['리본','ribbon','bow']],
    ['레이스', ['레이스','lace']],
    ['트위드', ['트위드','tweed']],
    ['새틴', ['새틴','satin']],
    ['시스루', ['시스루','sheer']],
    ['프릴', ['프릴','러플','frill','ruffle']],
    ['플리츠', ['플리츠','pleat']],
    ['더블벨트', ['더블벨트']],
    ['벨트', ['벨트','belt']],
    ['체인', ['체인','chain']],
    ['비즈', ['비즈','큐빅','스톤','bead']],
    ['코르셋', ['코르셋','corset']],
    ['컷아웃', ['컷아웃','cutout','cut-out']],
    ['레더', ['레더','가죽','leather']],
    ['슬릿', ['슬릿','트임','slit']],
    ['퍼프소매', ['퍼프소매','퍼프']],
    ['민소매', ['민소매','슬리브리스','sleeveless']],
    ['긴소매', ['긴소매','긴팔','롱슬리브','long sleeve']],
    ['반소매', ['반소매','반팔','short sleeve']],
    ['A라인', ['a라인','a-line','플레어']],
    ['슬림핏', ['슬림핏','슬림','h라인','바디라인']]
  ];

  for (const [label, words] of featureGroups) {
    if (label === '셔링' && hay.includes(norm('랩셔링'))) continue;
    if (label === '벨트' && hay.includes(norm('더블벨트'))) continue;
    if (words.some(word => hay.includes(norm(word)))) add(label);
    if (out.length >= 4) break;
  }

  const kind = productKindLabel(p);
  if (kind) add(kind);
  return out.slice(0, 5);
}

function cleanMaterialText(value) {
  return safeText(value)
    .replace(/\([^)]*(?:같은\s*디자인|다른\s*컬러|다른컬러|다큰컬러|컬러\s*\d*|S\d{3,}|\d{3,})[^)]*\)/gi, '')
    .replace(/\([^)]*같은디자인[^)]*\)/gi, '')
    .replace(/(?:\/|,)?\s*(?:같은\s*디자인|다른\s*컬러|같은디자인|다른컬러|다큰컬러).*$/gi, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function specValue(label, value) {
  const clean = safeText(value).replace(/\s*\/\s*/g, ' / ').replace(/\s{2,}/g, ' ').trim();
  if (label === t('fabric')) return cleanMaterialText(clean).replace(/\s\/\s/g, '<br>');
  return clean;
}
function specCells(p) {
  const hasDetailedWear = Array.isArray(p.wearTables) && p.wearTables.length;
  const hasDetailedSize = !!structuredSizeTables(p) || (!!safeText(p.sizeInfo) && /([A-Z]{1,2}|55|66|77|88|FREE)\(/i.test(safeText(p.sizeInfo)));
  const hasDetailedProductInfo = hasDetailedWear || hasDetailedSize;
  const baseItems = [
    [t('color'), displayColors(p) || t('ask')],
    [t('size'), simpleSize(p)],
    [({ko:'구성별 사이즈',en:'Component sizes',zh:'分件尺码',ja:'アイテム別サイズ'}[LANG] || '구성별 사이즈'), safeText(p.sizeComponents)],
    [t('fabric'), safeText(localizedProductValue(p, 'fabric'))]
  ];
  const wearItems = [
    [t('lining'), safeText(localizedProductValue(p, 'lining'))],
    [t('stretch'), safeText(localizedProductValue(p, 'stretch'))],
    [t('cap'), safeText(localizedProductValue(p, 'cap'))],
    [t('sheer'), safeText(localizedProductValue(p, 'see'))],
    [t('thickness'), safeText(localizedProductValue(p, 'thickness'))],
    [t('zipper'), safeText(localizedProductValue(p, 'zipper'))]
  ];
  const orderOptions = p.tiaraOrderOptions || [];
  const hasOrderColors = orderOptions.some(o => (o.colors || []).length);
  const hasOrderSizes = orderOptions.some(o => o.size);
  const visibleBase = baseItems.filter(([, value], i) => value && !(i === 0 && hasOrderColors) && !((i === 1 || i === 2) && hasOrderSizes));
  const items = hasDetailedProductInfo
    ? []
    : visibleBase.concat(wearItems).filter(([, value]) => value);
  return items.map(([label, value]) => `<div class="cell"><b>${label}</b><span>${specValue(label, value)}</span></div>`).join('');
}
function sizeGuideRows(groupText) {
  const rows = [];
  const rowRe = /([A-Z]{1,2}|FREE|55|66|77|88)\(([^)]*)\)/gi;
  let match;
  const pick = (text, labels) => {
    const label = labels.join('|');
    const found = text.match(new RegExp(`(?:${label})\\s*:?\\s*([\\d.]+)`, 'i'));
    return found ? found[1] : '';
  };
  const sleeve = pick(groupText, ['소매', '팔']);
  const length = pick(groupText, ['총장', '총길이', '기장', '길이']);
  while ((match = rowRe.exec(groupText))) {
    const body = match[2];
    rows.push({
      size: match[1],
      chest: pick(body, ['가슴', '가']) || '-',
      waist: pick(body, ['허리', '허']) || '-',
      hip: pick(body, ['힙']) || '-',
      sleeve: pick(body, ['소매', '팔']) || sleeve || '-',
      length: pick(body, ['총장', '총길이', '기장', '길이']) || length || '-'
    });
  }
  return rows;
}
function structuredSizeTables(p) {
  const localTables = localizedSizeTables(p);
  if (!Array.isArray(localTables) || !localTables.length) return '';
  const tables = localTables.map(group => {
    const rawColumns = Array.isArray(group.columns) && group.columns.length ? group.columns : [t('size'), t('totalLength'), t('sleeve'), t('chest'), t('waist'), t('hip')];
    const rows = Array.isArray(group.rows) ? group.rows : [];
    if (!rows.length) return '';
    const columns = rawColumns.filter((col, index) => {
      if (index === 0 || /사이즈|size/i.test(safeText(col))) return true;
      return rows.some(row => {
        const value = safeText(row[col]).trim();
        return value && value !== '-' && value !== '—';
      });
    });
    const shortHeader = col => ({ '가슴단면': t('chest'), '허리단면': t('waist'), '힙단면': t('hip'), '소매길이': t('sleeve'), '총길이': t('totalLength'), 'Chest': t('chest'), 'Waist': t('waist'), 'Hip': t('hip'), 'Sleeve': t('sleeve'), 'Length': t('totalLength') }[safeText(col)] || safeText(col));
    const head = columns.map(col => `<th>${shortHeader(col)}</th>`).join('');
    const body = rows.map(row => `<tr>${columns.map(col => `<td>${safeText(row[col]) || '-'}</td>`).join('')}</tr>`).join('');
    return `<div class="size-table-wrap"><p>${safeText(group.title) || t('actualSize')}</p><table class="size-table"><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table></div>`;
  }).filter(Boolean).join('');
  return tables;
}
function sizeGuideBlock(p) {
  if (p.tiaraMeasurementConflict) return `<div class="box size-guide"><b>${t('sizeGuide')}</b><p>${({ko:'현재 사이즈 구성과 기존 실측표가 달라 정확한 실측은 문의해 주세요.',en:'The current size range differs from the previous measurements. Please enquire for exact measurements.',zh:'当前尺码与旧实测表不一致，准确尺寸请咨询。',ja:'現在のサイズ展開と旧実寸表が異なるため、実寸はお問い合わせください。'}[LANG] || t('sizeAsk'))}</p></div>`;
  const structured = structuredSizeTables(p);
  if (structured) return `<div class="box size-guide"><b>${t('sizeGuide')}</b>${structured}<p class="size-note">${LANG === 'ko' ? '실측은 단면 기준이며 측정 방법에 따라 1~2cm 정도 오차가 있을 수 있습니다.' : LANG === 'en' ? 'Measurements are flat and may vary by 1–2cm depending on how they are taken.' : LANG === 'zh' ? '实测为平铺尺寸，因测量方式不同可能有1–2cm误差。' : '実寸は平置き基準で、測定方法により1〜2cmの誤差が出る場合があります。'}</p></div>`;
  const info = safeText(p.sizeInfo);
  if (!info || !/([A-Z]{1,2}|55|66|77|88|FREE)\(/i.test(info)) {
    return `<div class="box size-guide"><b>${t('sizeGuide')}</b><p>${t('sizeAsk')}</p></div>`;
  }
  const groups = info.split('|').map(x => x.trim()).filter(Boolean).slice(0, 3);
  const tables = groups.map(group => {
    const rows = sizeGuideRows(group);
    if (!rows.length) return '';
    const title = /스커트|하의|skirt|bottom/i.test(group) ? t('topBottom') : /상의|블라우스|top|blouse/i.test(group) ? t('topDress') : t('actualSize');
    const specs = [
      { key: 'size', label: t('size') },
      { key: 'chest', label: t('chest') },
      { key: 'waist', label: t('waist') },
      { key: 'hip', label: t('hip') },
      { key: 'sleeve', label: t('sleeve') },
      { key: 'length', label: t('totalLength') }
    ].filter((spec, index) => index === 0 || rows.some(row => {
      const value = safeText(row[spec.key]).trim();
      return value && value !== '-' && value !== '—';
    }));
    return `<div class="size-table-wrap"><p>${title}</p><table class="size-table"><thead><tr>${specs.map(spec => `<th>${spec.label}</th>`).join('')}</tr></thead><tbody>${rows.map(row => `<tr>${specs.map(spec => `<td>${safeText(row[spec.key]) || '-'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  }).filter(Boolean).join('');
  return `<div class="box size-guide"><b>${t('sizeGuide')}</b>${tables || `<p>${t('sizeAsk')}</p>`}</div>`;
}

function productInfoImageBlock(p) {
  // Size/material/wear information is displayed as native text tables only.
  return '';
}

function wearInfoBlock(p) {
  const localWearTables = localizedWearTables(p);
  if (!Array.isArray(localWearTables) || !localWearTables.length) return '';
  const blocks = localWearTables.map(group => {
    const items = group.items && typeof group.items === 'object' ? group.items : {};
    const rows = Object.entries(items).map(([key, value]) => { const k = safeText(key); const v = k === '소재' ? cleanMaterialText(value) : safeText(value); return [k, v]; }).filter(([, value]) => value).map(([key, value]) => `<tr><th>${key}</th><td>${value}</td></tr>`).join('');
    if (!rows) return '';
    return `<div class="wear-table-wrap"><p>${safeText(group.title) || t('wearInfo')}</p><table class="wear-table"><tbody>${rows}</tbody></table></div>`;
  }).filter(Boolean).join('');
  return blocks ? `<div class="box wear-guide"><b>${t('wearInfo')}</b><div class="wear-table-grid">${blocks}</div></div>` : '';
}

/* NICE STYLE FINDER · metadata-based ranking, kept separate from product records.
   Only explicitly reviewed exceptions belong in STYLE_OVERRIDES. */
const STYLE_OVERRIDES = Object.freeze({
  // Example: 'PRODUCT-CODE': { club: -100, party: 3 }
});
const STYLE_RULES = {
  club: [
    [/미니|mini/i, 3], [/슬림핏|슬림|타이트|바디라인|H라인/i, 4],
    [/오프숄더|원숄더/i, 3], [/홀터|홀터넥/i, 3],
    [/컷아웃|코르셋|뷔스티에/i, 4], [/시스루|망사/i, 3],
    [/크롭|탑|투피스/i, 2], [/셔링/i, 2],
    [/글램|섹시|클럽/i, 4]
  ],
  party: [
    [/파티|글램|럭셔리/i, 4], [/비즈|스팽글|스팽클|진주|큐빅|시퀸/i, 4],
    [/레이스|새틴|벨벳/i, 3], [/오프숄더|홀터|원숄더/i, 2],
    [/미니|미디|롱드레스/i, 2], [/A라인|플레어|머메이드/i, 2],
    [/리본|프릴|셔링/i, 1]
  ],
  stage: [
    [/무대|공연|행사/i, 5], [/비즈|스팽글|스팽클|큐빅|시퀸/i, 5],
    [/레드|블루|핑크|화이트|실버|골드/i, 2], [/롱드레스|머메이드/i, 3],
    [/원숄더|오프숄더|홀터/i, 2], [/볼륨|플레어|프릴/i, 2],
    [/배색|컬러블록/i, 2]
  ],
  broadcast: [
    [/방송|BJ|촬영/i, 5], [/오프숄더|원숄더|홀터/i, 3],
    [/카라|리본|레이스|진주|비즈/i, 2], [/슬림핏|바디라인/i, 2],
    [/핑크|아이보리|화이트|레드|블루/i, 1], [/투피스|블라우스|탑/i, 2]
  ]
};
function styleEvidenceText(p) {
  // Product-specific features only. Generic sales copy, supplier and broadly applied
  // occasion keywords are excluded to avoid recommending almost the entire catalog.
  return [
    p.name, p.storeName, p.productName, p.category, p.length, p.fit,
    p.fabric, p.color, ...(p.styleTags || []),
    ...(p.designTags || []), ...(p.featureTags || [])
  ].filter(Boolean).join(' ');
}
const STYLE_SCORE_CACHE = new WeakMap();
function styleScores(p) {
  const cached = STYLE_SCORE_CACHE.get(p);
  if (cached) return cached;
  const evidence = styleEvidenceText(p);
  const score = Object.fromEntries(Object.entries(STYLE_RULES).map(([key, rules]) => [
    key, rules.reduce((total, [pattern, points]) => total + (pattern.test(evidence) ? points : 0), 0)
  ]));
  // A generic occasion tag is a weak hint only, never sufficient on its own.
  const scene = [...(p.sceneTags || []), ...(p.tags || [])].join(' ');
  for (const [key, pattern] of Object.entries({
    club: /클럽룩|클럽/i, party: /파티룩|파티/i,
    stage: /무대룩|무대의상|공연룩/i, broadcast: /방송룩|BJ룩/i
  })) if (pattern.test(scene)) score[key] += 1;
  const supplier = [p.supplier, p.vendor, p.origin].filter(Boolean).join(' ');
  if (/티아라/.test(supplier)) { score.club += 1; score.party += 1; }
  if (/앙크최/.test(supplier)) { score.party += 1; score.broadcast += 1; }
  if (/실루엣/.test(supplier)) { score.stage += 1; score.broadcast += 1; }
  if (Number(p.price) >= 100000) { score.party += 1; score.stage += 1; }
  if (Number(p.price) >= 130000 && isSetProduct(p)) score.party += 1;
  for (const [key, points] of Object.entries(STYLE_OVERRIDES[codeOf(p)] || {})) {
    if (Object.prototype.hasOwnProperty.call(score, key) && Number.isFinite(Number(points))) score[key] += Number(points);
  }
  STYLE_SCORE_CACHE.set(p, score);
  return score;
}
const STYLE_FILTER_TYPES = { STYLE_CLUB: 'club', STYLE_PARTY: 'party', STYLE_STAGE: 'stage', STYLE_BROADCAST: 'broadcast' };
const STYLE_FILTER_THRESHOLD = 9;
const STYLE_PAGE_SIZE = 30;
let STYLE_VISIBLE_COUNT = STYLE_PAGE_SIZE;
const STYLE_LABELS = {
  ko: { STYLE_CLUB:'클럽룩', STYLE_PARTY:'파티룩', STYLE_STAGE:'무대의상', STYLE_BROADCAST:'방송룩', heading:'STYLE FINDER', copy:'어떤 자리에 입으실 옷을 찾으세요?', subtitle:'상품 디자인과 용도별 특징을 바탕으로 추천합니다.' },
  en: { STYLE_CLUB:'Club Looks', STYLE_PARTY:'Party Looks', STYLE_STAGE:'Stagewear', STYLE_BROADCAST:'Broadcast Looks', heading:'STYLE FINDER', copy:'Shop for your occasion', subtitle:'Recommended using product attributes and descriptions.' },
  zh: { STYLE_CLUB:'夜店穿搭', STYLE_PARTY:'派对穿搭', STYLE_STAGE:'舞台服装', STYLE_BROADCAST:'直播穿搭', heading:'STYLE FINDER', copy:'根据穿着场景挑选', subtitle:'根据商品的设计特点推荐。' },
  ja: { STYLE_CLUB:'クラブルック', STYLE_PARTY:'パーティールック', STYLE_STAGE:'ステージ衣装', STYLE_BROADCAST:'配信ルック', heading:'STYLE FINDER', copy:'シーンに合わせて選ぶ', subtitle:'商品の特徴からおすすめします。' }
};
function styleFinderBlock() {
  const labels = STYLE_LABELS[LANG] || STYLE_LABELS.ko;
  return `<nav class="nice-style-finder" aria-label="STYLE FINDER">
    <div class="nice-style-finder-title"><strong>${labels.heading}</strong><span>${labels.copy}</span></div>
    <div class="nice-style-actions">${Object.keys(STYLE_FILTER_TYPES).map(key => `<button type="button" class="nice-style-button section-more" data-f="${key}">${labels[key]} <span aria-hidden="true">↗</span></button>`).join('')}</div>
  </nav>`;
}

function productText(p) {
  return [
    p.code, p.customerCode, p.name, p.storeName, p.productName, p.color, p.category, p.length,
    p.fit, p.size, p.sizeInfo, p.fabric, p.mainCopy, p.desc, p.description, p.recommend,
    p.origin, p.supplier, p.vendor, p.brand, p.lineName, p.folder, p.zipFolder,
    ...(p.colors || []), ...(p.options || []), ...(p.points || []), ...tags(p), ...(p.styleTags || []), ...(p.sceneTags || []), ...(p.searchKeywords || []), ...(p.badges || [])
  ].join(' ');
}
function focusedProductText(p) {
  return [
    p.name, p.storeName, p.productName, p.color, p.category, p.length, p.fit, p.size,
    p.fabric, ...(p.colors || []), ...(p.options || []), ...tags(p), ...(p.styleTags || []), ...(p.sceneTags || [])
  ].join(' ');
}
function supplierText(p) {
  return [p.code, p.origin, p.supplier, p.vendor, p.brand, p.lineName, p.folder, p.zipFolder, p.supplierProductNo].join(' ');
}
function isJessicaProduct(p) {
  return /^JES-/.test(codeOf(p)) || /제시카|Jessica/i.test(supplierText(p));
}
function isTiaraProduct(p) {
  return /티아라|Tiara/i.test(supplierText(p));
}
function isWideSizeSupplier(p) {
  const text = supplierText(p);
  return WIDE_SIZE_SUPPLIERS.some(name => text.includes(name));
}
function isSize77Available(p) {
  if (p.size77Available === true) return true;
  if (isWideSizeSupplier(p)) return true;
  return (p.sizeTags || []).some(x => String(x) === '77') || /(^|[^0-9])77([^0-9]|$)/.test(String(p.size || p.sizeInfo || ''));
}
function isSize88Available(p) {
  if (isCurrentAnkProduct(p)) return false;
  if (p.size88Available === true) return true;
  if (isJessicaProduct(p) || isTiaraProduct(p)) return false;
  if (isWideSizeSupplier(p)) return true;
  return (p.sizeTags || []).some(x => String(x) === '88') || /(^|[^0-9])88([^0-9]|$)/.test(String(p.size || p.sizeInfo || ''));
}
function sizeBadgeText(p) {
  const s77 = isSize77Available(p);
  const s88 = isSize88Available(p);
  if (s77 && s88) return '77/88가능';
  if (s77) return '77가능';
  if (s88) return '88가능';
  return '';
}
function isWideSize(p) {
  return isSize77Available(p) && isSize88Available(p);
}
function hasExtendedSizeLeadTime(p) {
  return isWideSizeSupplier(p);
}
function isFittingAvailable(p) {
  return p.isFittingAvailable === true;
}
function isSameDayCandidate(p) {
  return p.isSameDayDelivery === true;
}
function isSameDayVisible(p) {
  return isVipActive() && isSameDayCandidate(p);
}
function isLongDressProduct(p) {
  const label = [p.category, p.length, p.name, p.storeName, p.productName, p.seoName, ...(p.tags || []), ...(p.styleTags || []), ...(p.sceneTags || [])].join(' ');
  return p.category === '롱드레스'
    || p.category === '롱투피스'
    || p.category === 'LONG'
    || /롱드레스|롱원피스|롱투피스/i.test(label);
}
function isCostume(p) {
  const hay = norm(focusedProductText(p));
  if (COSTUME_STRONG.some(k => hay.includes(norm(k)))) return true;
  const softHits = COSTUME_SOFT.filter(k => hay.includes(norm(k))).length;
  const hasStyleAnchor = /리본|빅리본|카라|스트라이프|체크|플리츠|세트|투피스|미니드레스|망사|레이스/.test(focusedProductText(p));
  return softHits >= 2 && hasStyleAnchor;
}
function isJessicaStoreStockProduct(p) {
  return p && (p.storeStockPriority === true || JESSICA_STORE_STOCK_CODES.has(codeOf(p)));
}
function rankProduct(p) {
  let score = Number(p.priority || 0);
  if (p.sourceInfo === 'NICE_1216') score += 65000;
  if (p.sourceInfo === 'JESSICA_WINTER_2026') score += 55000;
  if (p.sourceInfo === 'NICE_1107') score += 45000;
  if (p.sourceInfo === 'NICE_1018') score += 35000;
  // 전체(ALL)에서는 매장에 실제 입고된 제시카 재고를 가장 먼저 노출합니다.
  if (isJessicaStoreStockProduct(p)) score += 22000;
  // 8월 신상은 전체(ALL)에서도 먼저 보이도록 우선 가중치를 줍니다.
  if (isAugustNewProduct(p)) score += 12000;
  // 9/12 제시카 등록분은 NEW ARRIVAL에는 넣지 않고, 전체상품에서 기존 신상 바로 아래에 노출합니다.
  if (p.collection === 'JESSICA_SEP12') score += 11000;
  if (p.mainDisplay) score += 10000;
  if (isJulyNewProduct(p)) score += 9000;
  if (p.featured) score += 7000;
  if (isJuneFinalNewProduct(p)) score += 4500;
  if (isBest(p)) score += 3600;
  if (isNew(p)) score += 2500;
  if (isWideSize(p)) score += 250;
  if (mainImg(p)) score += 200;
  return score;
}
function sortProducts(list) {
  return [...list].sort((a, b) => rankProduct(b) - rankProduct(a) || codeOf(a).localeCompare(codeOf(b), 'ko'));
}
// 최근 신상은 거래처별로 묶고, 동일 거래처 안에서는 큰 상품번호가 먼저 보이도록 정렬합니다.
function sortNewBySupplierAndCode(list) {
  const supplierOrder = ['펄', '지나', '임마누엘', '티아라', '실루엣', '제시카', '앙크최', '지니', '세윤', '희야', '그레이스', '써니', '예스', '햅번'];
  const order = name => { const i = supplierOrder.indexOf(String(name || '').trim()); return i < 0 ? supplierOrder.length : i; };
  const codeNumber = p => { const m = String(codeOf(p)).match(/(\d+)(?!.*\d)/); return m ? Number(m[1]) : -1; };
  return [...list].sort((a, b) => order(a.supplier) - order(b.supplier) || String(a.supplier || '').localeCompare(String(b.supplier || ''), 'ko') || codeNumber(b) - codeNumber(a) || codeOf(b).localeCompare(codeOf(a), 'ko'));
}
// Jessica winter codes include JES-2609-25/26, so compare whole codes naturally.
function sortJessicaWinter(items) {
  return [...items].sort((a, b) => codeOf(b).localeCompare(codeOf(a), 'en', { numeric: true }));
}
function designGroupKey(p) {
  return p && p.designGroupId ? String(p.designGroupId) : codeOf(p);
}
function uniqueByDesignGroup(items) {
  const seen = new Set();
  return items.filter(p => {
    const key = designGroupKey(p);
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}
function chooseUniqueByDesignGroup(list, limit) {
  return uniqueByDesignGroup(list.filter(p => mainImg(p))).slice(0, limit);
}
function nicePickProducts(visible = PRODUCTS.filter(visibleToAudience)) {
  const byCode = new Map(visible.map(p => [codeOf(p), p]));
  return NICE_PICK_CODES
    .map(code => byCode.get(code))
    .filter(p => p && mainImg(p))
    .slice(0, NICE_PICK_TOTAL_LIMIT);
}
function editorSelectItems(visible) {
  const picked = nicePickProducts(visible);
  if (picked.length) return picked.slice(0, NICE_PICK_TOTAL_LIMIT);
  const excluded = new Set(EDITOR_SELECT_EXCLUDED_CODES);
  const pinned = EDITOR_SELECT_PINNED_CODES
    .map(code => visible.find(p => codeOf(p) === code))
    .filter(p => p && mainImg(p));
  const pinnedCodes = new Set(pinned.map(codeOf));
  const need = Math.max(0, EDITOR_SELECT_LIMIT - pinned.length);
  const fallback = choose(
    sortProducts(
      visible.filter(p =>
        isBest(p) &&
        !excluded.has(codeOf(p)) &&
        !pinnedCodes.has(codeOf(p))
      )
    ),
    need
  );
  return [...pinned, ...fallback].slice(0, EDITOR_SELECT_LIMIT);
}
function newArrivalItems(visible, editorCodes) {
  const silhouettePinnedCodes = ['S92901V', 'S93001'];
  const ancPinnedCodes = ['ANC-5001', 'ANC-5023', 'ANC-5010', 'ANC-5057', 'ANC-5090', 'ANC-5096'];
  const visibleMap = new Map(visible.map(p => [codeOf(p), p]));
  const silhouettePinned = silhouettePinnedCodes.map(code => visibleMap.get(code)).filter(Boolean);
  const ancPinned = ancPinnedCodes.map(code => visibleMap.get(code)).filter(Boolean);
  const pinnedSet = new Set([...silhouettePinned, ...ancPinned].map(codeOf));
  const existingFresh = chooseUniqueByDesignGroup(
    sortProducts(visible.filter(p => isAugustNewProduct(p) && !pinnedSet.has(codeOf(p)))),
    8
  );
  const jessicaWinterArrivals = sortJessicaWinter(visible.filter(p => p.sourceInfo === 'JESSICA_WINTER_2026'));
  return [...jessicaWinterArrivals, ...silhouettePinned, ...ancPinned, ...existingFresh];
}
const SILHOUETTE_N260035_MANNEQUIN = 'Silhouette/N260035/N260035_1.jpg';
function appendSilhouetteMannequinCut(p) {
  if (codeOf(p) !== 'N260035') return p;
  const path = SILHOUETTE_N260035_MANNEQUIN;
  const images = Array.isArray(p.images) ? [...p.images] : [];
  if (!images.some(x => String(x || '').split('?')[0] === path)) images.push(path);
  p.images = images;
  const cuts = Array.isArray(p.cuts) ? [...p.cuts] : [];
  if (!cuts.some(x => x && String(x.url || '').split('?')[0] === path)) {
    cuts.push({ url: path, source: path, cut: '마네킹컷' });
  }
  p.cuts = cuts;
  return p;
}
function normalizeProduct(p) {
  if (!p.collection && p.category === 'MINI') p.collection = 'A';
  normalizeCurrentAnkProduct(p);
  appendSilhouetteMannequinCut(p);
  return p;
}
function filters() {
  return isVipActive() ? [...FILTERS_BASE, 'SAME_DAY'] : FILTERS_BASE;
}
function quickWords() {
  return isVipActive() ? [...QUICK_BASE, ...QUICK_VIP] : QUICK_BASE;
}
function buildQuick() {
  quick.innerHTML = quickWords().map(k => `<button class="quick-chip" type="button" data-q="${k}">${quickLabel(k)}</button>`).join('');
}
function buildChips() {
  chips.innerHTML = filters().map(f => `<button class="chip ${f === FILTER ? 'on' : ''}" type="button" data-f="${f}">${filterLabel(f)}</button>`).join('');
}
function applyView(nextFilter, { search = '', push = false, scroll = false } = {}) {
  FILTER = nextFilter;
  STYLE_VISIBLE_COUNT = STYLE_PAGE_SIZE;
  q.value = search || '';
  buildChips();
  render();
  if (scroll) scrollTo({ top: 0, behavior: 'smooth' });
  if (push) history.pushState({ niceView: true, filter: FILTER, search: q.value }, '', FILTER === 'HOME' && !q.value.trim() ? location.pathname : `#view-${FILTER.toLowerCase()}`);
}
function cCount(k) {
  return PRODUCTS.filter(p => (k === 'A' ? isJuneFinalNewProduct(p) : k === 'D' ? isMiniDressEditProduct(p) : k === 'E' ? isPlusFitEditProduct(p) : p.collection === k) && visibleToAudience(p)).length;
}
function sectionName() {
  if (FILTER === 'HOME') return 'SHOWROOM';
  const c = COLLECTIONS.map(localizedCollection).find(x => x.filter === FILTER);
  if (c) return c.title;
  if (FILTER === 'NEW') return filterLabel('NEW');
  if (FILTER === 'BEST') return filterLabel('BEST');
  if (FILTER === 'COSTUME') return filterLabel('COSTUME');
  if (FILTER === 'ANC_NEW') return filterLabel('ANC_NEW');
  if (FILTER === 'TIARA_NEW') return filterLabel('TIARA_NEW');
  if (FILTER === 'LUXURY_NEW') return filterLabel('LUXURY_NEW');
  if (STYLE_FILTER_TYPES[FILTER]) return (STYLE_LABELS[LANG] || STYLE_LABELS.ko)[FILTER];
  if (FILTER === 'MINI') return 'MINI DRESS';
  if (FILTER === 'MIDI') return 'MIDI DRESS';
  if (FILTER === 'TWO_PIECE') return 'TWO PIECE';
  if (FILTER === 'LONG') return 'LONG DRESS';
  if (FILTER === 'SAME_DAY') return filterLabel('SAME_DAY');
  return 'ALL COLLECTION';
}
function sectionIntro() {
  if (FILTER === 'HOME') return t('showroomIntro');
  if (FILTER === 'NEW') return t('newIntro');
  if (FILTER === 'BEST') return t('bestIntro');
  if (FILTER === 'COSTUME') return t('costumeIntro');
  if (FILTER === 'ANC_NEW') return '앙크최 26FW 신상만 모아보는 메뉴입니다.';
  if (FILTER === 'TIARA_NEW') return '티아라 최신 신상만 모아보는 메뉴입니다.';
  if (FILTER === 'LUXURY_NEW') return '최근 입고될 럭셔리룩 신상을 모아보는 메뉴입니다.';
  if (STYLE_FILTER_TYPES[FILTER]) return (STYLE_LABELS[LANG] || STYLE_LABELS.ko).subtitle;
  if (FILTER === 'MINI') return t('miniIntro');
  if (FILTER === 'MIDI') return t('midiIntro');
  if (FILTER === 'TWO_PIECE') return t('twoPieceIntro');
  if (FILTER === 'LONG') return t('longIntro');
  const c = COLLECTIONS.map(localizedCollection).find(x => x.filter === FILTER);
  return c ? c.desc : '';
}
// Supplier-name search-only lookup; no supplier-name strings are rendered or added to public product fields.
const TIARA_NAME_SEARCH_INDEX = {"439127":["TIA-S935","TIA-S936","TIA-S937"],"15brkwp":["TIA-S867"],"6t5zlf":["TIA-S867"],"8jmg81":["TIA-S867"],"72mfxj":["TIA-S867"],"19dgnjt":["TIA-S867"],"mud8fh":["TIA-S900","TIA-S901"],"1hfgocf":["TIA-S900","TIA-S901"],"54u9ml":["TIA-S900","TIA-S901"],"9p9itv":["TIA-S900","TIA-S901"],"ihtl05":["TIA-S900","TIA-S901"],"jn4cd5":["TIA-S867"],"60jjcv":["TIA-S867"],"g6vb7l":["TIA-S867"],"doasmb":["N260111"],"1pjset3":["N260111"],"jr53kb":["N260111"],"ixy0lb":["N260116","N260119"],"h4c3k5":["N260116","N260119"],"43i84o":["N260118"],"56ph2b":["N260118"],"pefnt7":["N260118"],"1pobh6o":["N260119"],"1p27wx":["N260119"],"hhnjqi":["N260150","N260151","N260152","N260153"],"1hjw0ip":["N260218"],"1g4zro9":["N260218"],"pknl8j":["N260218"],"1e0913z":["N260218"],"1c4iwh5":["N260218"],"1vvx0mp":["N260222"],"1jx0bz5":["N260222"],"1bvzohv":["N260222"],"1jo88ez":["N260224"],"1x3noav":["N260224"],"1b39w69":["N260224"],"1yq5u9f":["S662"],"yewpd3":["S662"],"1kdw257":["S662"],"pxrii1":["S662"],"j3ct0p":["S662"],"yzk4a7":["S663","S664"],"19faafr":["S663","S664"],"15mbug3":["S663","S664"],"1b3hrlr":["S663","S664"],"152hamh":["S663","S664"],"mnqixd":["S665","S667","S668","S669"],"1ugaicp":["S665","S667","S668","S669"],"17tvod9":["S665","S667","S668","S669"],"1mcmo70":["S665","S667","S668","S669"],"n6a3c3":["S665","S667","S668","S669"],"jnlg2h":["S676","S677"],"1t578ip":["S676","S677"],"chuy5h":["S676","S677"],"1s5ssic":["S676","S677"],"13sjzgr":["S676","S677"],"gejdkl":["S678","S679","S680"],"5enyhp":["S678","S679","S680"],"lcklnt":["S678","S679","S680"],"1ia63a8":["S678","S679","S680"],"nfkhy7":["S678","S679","S680"],"1iz8ts":["S681","S682"],"h0178o":["S681","S682"],"1a48jy4":["S681","S682"],"1gjbh7r":["S681","S682"],"vv5ryo":["S681","S682"],"1slpocp":["S701","S702"],"wgcb5p":["S701","S702"],"17az4rr":["S701","S702"],"oga9n9":["S703","S704","S705"],"1gqg14t":["S703","S704","S705"],"do437t":["S703","S704","S705"],"4kxjy8":["S703","S704","S705"],"18xfoqn":["S703","S704","S705"],"1l2r00t":["S706","S707","S708"],"1i4iygl":["S706","S707","S708"],"11uh1gx":["S706","S707","S708"],"rp1so":["S706","S707","S708"],"3se1s7":["S706","S707","S708"],"1lypdo7":["S711","S712"],"1jpyw3z":["S711","S712"],"1j2pruj":["S711","S712"],"hgib4a":["S711","S712"],"kn25lx":["S711","S712"],"ej8o74":["S713","S714","S715","S716"],"sadw2g":["S713","S714","S715","S716"],"mmbm6k":["S713","S714","S715","S716"],"16hiyif":["S713","S714","S715","S716"],"17ysd4w":["S713","S714","S715","S716"],"1cb1fkc":["S717","S718"],"g5lc84":["S717","S718"],"ho7zr4":["S717","S718"],"1jcds8j":["S717","S718"],"dvw1b8":["S717","S718"],"xep0wz":["S737","S738"],"fh0xvb":["S737","S738"],"1mr6eh7":["S737","S738"],"h7hawd":["S737","S738"],"k2gcwl":["S737","S738"],"1lvpf9j":["S737","S738"],"15xnnrj":["S739","S740"],"1dbl20n":["S739","S740"],"1goqfvt":["S739","S740"],"1tioeax":["S739","S740"],"18m1657":["S739","S740"],"2nxppv":["S741","S742"],"1iolxpn":["S741","S742"],"19pamdb":["S741","S742"],"7te6bn":["S741","S742"],"soqxkd":["S741","S742"],"lbs4ih":["S743","S744"],"hh0dht":["S743","S744"],"vx0azl":["S743","S744"],"18eogz5":["S743","S744"],"1efpd6b":["S743","S744"],"m7llf9":["S745","S746"],"984t5t":["S745","S746"],"1qvuov1":["S745","S746"],"1i7nqux":["S745","S746"],"18txkm1":["S745","S746"],"8jnpm3":["S745","S746"],"g8qb7b":["S747","S748","S749"],"nk5nn7":["S747","S748","S749"],"1p4dcxr":["S747","S748","S749"],"1hcebx3":["S747","S748","S749"],"zadbaj":["S747","S748","S749"],"1b16btx":["S747","S748","S749"],"erd0jr":["S750","S751"],"1huyjkz":["S750","S751"],"1t8sojz":["S750","S751"],"19lf0yl":["S750","S751"],"by9yzp":["S750","S751"],"sbh6yf":["S750","S751"],"n099z0":["S752","S753","S754","S755"],"11s2x8g":["S752","S753","S754","S755"],"jp799o":["S752","S753","S754","S755"],"19p3ki1":["S752","S753","S754","S755"],"1bqjnk9":["S752","S753","S754","S755"],"1rpwnwb":["S752","S753","S754","S755"],"17sykhd":["S973","S974"],"9luf2i":["S973","S974"],"1dbre":["S973","S974"],"u8pb1m":["S979"],"1sqzcnl":["S979"],"1w2g1y1":["S979"],"y80kc2":["S980"],"7alih5":["S981"],"t6fvuv":["S983","SEP09-S982"],"mp52yn":["S983","SEP09-S982"],"2i8xzf":["S983","SEP09-S982"],"jzdxp6":["S983","SEP09-S982"],"bd54t1":["S983","SEP09-S982"],"16icz4n":["S984"],"16q6ltb":["S984"],"1wdssxl":["S984"],"79rlyl":["S985","S986","S987"],"1xoegpx":["S985","S986","S987"],"134ag01":["S985","S986","S987"],"ej4pyg":["S985","S986","S987"],"1flcvg7":["S985","S986","S987"],"yz1s9k":["S988"],"18c3i30":["S988"],"z8i8dg":["S988"],"1h477ll":["S989"],"z5j1c1":["S989"],"1jjk18l":["S989"],"wlw1bo":["S989"],"1nhygb":["S989"],"unwuz5":["S993"],"12zdirp":["S993"],"i24v1b":["S993"],"zffyx":["S994","S995","S996"],"1hwbyct":["S994","S995","S996"],"1rg3zxz":["S994","S995","S996"],"alr1h9":["SEP09-S980","SEP09-S981"],"161yld5":["SEP09-S980","SEP09-S981"],"b1pa3f":["SEP09-S980","SEP09-S981"],"18vcsds":["T013","T014"],"1fp26as":["T013","T014"],"18tcbu4":["T013","T014"],"saw2d1":["T015","T016","T017"],"zp2c9t":["T015","T016","T017"],"fyoj37":["T015","T016","T017"],"c93ao6":["T018","T019","T020"],"17y7aem":["T018","T019","T020"],"s5zcl6":["T018","T019","T020"],"iry65p":["T018","T019","T020"],"17ceq0q":["T018","T019","T020"],"1ybl85":["T021","T022","T023"],"1q86x5t":["T021","T022","T023"],"ok7k2r":["T021","T022","T023"],"18xjzxc":["T024","T025"],"1y4bhko":["T024","T025"],"1xxk3u4":["T024","T025"],"1ylufpz":["T024","T025"],"cx4twz":["T026","T027"],"grzjnb":["T026","T027"],"uu9n4t":["T026","T027"],"kixwdh":["T026","T027"],"ojnxmo":["T040","T041","T042"],"t6dg2o":["T040","T041","T042"],"1f59fix":["T040","T041","T042"],"1fqizp5":["T040","T041","T042"],"xl49aj":["T040","T041","T042"],"1j11umv":["T043","T044"],"emrucb":["T043","T044"],"1s0zczr":["T043","T044"],"12e11pd":["T043","T044"],"1ujyudk":["T045","T046"],"1p50w9x":["T045","T046"],"tkmxz1":["T045","T046"],"1884frz":["T045","T046"],"1sn345r":["T047","T048","T049"],"zsx40p":["T047","T048","T049"],"4i8jqx":["T047","T048","T049"],"141uk7f":["T047","T048","T049"],"1y2f04m":["T050"],"k5xrtj":["T050"],"y2c1qq":["T051"],"1k7yua2":["T051"],"1sqy8ey":["T051"],"1gexn1b":["T051"],"75ky9h":["T051"],"h8txel":["T051"],"lioxbd":["T051"],"19n9puo":["T051"],"1gkeuub":["T052","T053","T054"],"kzdh7k":["T052","T053","T054"],"tleht9":["T052","T053","T054"],"ffrwyd":["T052","T053","T054"],"hbvbnr":["T052","T053","T054"],"6pq6b1":["T070","T071","T072"],"1sdr92d":["T070","T071","T072"],"1uziept":["T070","T071","T072"],"noebqg":["T070","T071","T072"],"1xs5p6f":["T070","T071","T072"],"13v0qdk":["T074","T075"],"c8f40g":["T074","T075"],"wv1bys":["T074","T075"],"1dpzzfz":["T074","T075"],"1e23n8o":["T074","T075"],"1sidf33":["T076","T077"],"1brzqav":["T076","T077"],"l3oif7":["T076","T077"],"1ncmcwy":["T076","T077"],"esuynh":["T076","T077"],"4v3jfn":["T078","T079","T080","T081"],"11oue9j":["T078","T079","T080","T081"],"oy02h7":["T078","T079","T080","T081"],"sck71l":["T078","T079","T080","T081"],"db5grt":["T078","T079","T080","T081"],"fmn8b":["T078","T079","T080","T081"],"2x8bz3":["T082"],"1qj789j":["T082"],"272h3l":["T082"],"tif625":["T083","T084","T085"],"66jyqt":["T083","T084","T085"],"1czd7nl":["T083","T084","T085"],"1g6pl9k":["T083","T084","T085"],"1nlxs53":["T083","T084","T085"],"1ti9wzq":["T105","T106","T107"],"oj2j8u":["T105","T106","T107"],"1wqf116":["T105","T106","T107"],"vawqb1":["T105","T106","T107"],"ewvsu2":["T105","T106","T107"],"lz42rd":["T108","T109","T110"],"73e87h":["T108","T109","T110"],"13u19xz":["T108","T109","T110"],"yfl2tk":["T111","T112","T113"],"tgou1c":["T111","T112","T113"],"1owqtw4":["T111","T112","T113"],"1knytyn":["T111","T112","T113"],"106a4bs":["T111","T112","T113"],"t156np":["T114","T115","T116"],"1n45d5t":["T114","T115","T116"],"5ugufx":["T114","T115","T116"],"ojg23t":["T114","T115","T116"],"1e37t49":["T114","T115","T116"],"b0v9cr":["T114","T115","T116"],"122j88m":["T117"],"on72bi":["T117"],"yko0r2":["T117"],"bv37g3":["T117"],"crp23j":["T117","T117-ALT","T118","T119"],"aq4qlj":["T117","T117-ALT","T118","T119"],"1cc45ij":["T117","T117-ALT","T118","T119"],"1nahr96":["T117","T117-ALT","T118","T119"],"1gqkkc5":["T117","T117-ALT","T118","T119"],"qdndsp":["T120","T121"],"zva841":["T120","T121"],"11rxsht":["T120","T121"],"19jm28h":["T120","T121"],"1as90wj":["T120","T121"],"m69w1":["T141","T142"],"gwqhh1":["T141","T142"],"1i8z2l5":["T141","T142"],"ej3hf6":["T141","T142"],"1x0aj84":["T141","T142"],"1291yym":["T141","T142"],"3ldkl9":["T143","T144","T145","T146"],"1gv6e5h":["T143","T144","T145","T146"],"z5i6lf":["T143","T144","T145","T146"],"a1s9a7":["T143","T144","T145","T146"],"1640utl":["T143","T144","T145","T146"],"nfguat":["T147","T148","T149","T150"],"9nc4f5":["T147","T148","T149","T150"],"1wqhop6":["T147","T148","T149","T150"],"kufn18":["T147","T148","T149","T150"],"12a6eeu":["T147","T148","T149","T150"],"1njnep2":["T151"],"1onn8m6":["T151"],"1w0hd0m":["T151"],"1f5xbhp":["T151"],"cl50mx":["T151"],"lb0p51":["T151"],"lw358x":["T152","T153"],"1st6yy1":["T152","T153"],"1vptlb1":["T152","T153"],"1almvwc":["T152","T153"],"1nvom77":["T152","T153"],"37kloz":["T154","T155","T156","T157"],"1o0vx3n":["T154","T155","T156","T157"],"po63cl":["T154","T155","T156","T157"],"1bvjf30":["T179","T180"],"1yb78br":["T179","T180"],"3z8qsb":["T179","T180"],"b9f8ol":["T179","T180"],"fa1ilz":["T181","T182"],"1hfldzj":["T181","T182"],"36qgjf":["T181","T182"],"iqmuve":["T181","T182"],"wzavvp":["T181","T182"],"1v59sad":["T183","T184","T185"],"7rzxpd":["T183","T184","T185"],"3xzf6l":["T183","T184","T185"],"6oyj59":["T183","T184","T185"],"1xzc6dx":["T183","T184","T185"],"3q0eiv":["T183","T184","T185"],"y2w8kr":["T186","T187"],"1kakeuj":["T186","T187"],"70z2gt":["T186","T187"],"f71gtz":["T188"],"1e8x6vj":["T188"],"7gdcfv":["T188"],"1t3sv62":["T188"],"pydx45":["T188"],"12h7637":["T189"],"10nbx05":["T190","T191"],"1r8935":["T190","T191"],"1fixdvn":["T190","T191"],"og5jej":["T192","T193","T194"],"122r8d7":["T192","T193","T194"],"1219q8d":["T192","T193","T194"],"1n4j3ov":["T195","T196","T197"],"6zt5nb":["T195","T196","T197"],"d9rf0z":["T195","T196","T197"],"ecph2q":["T195","T196","T197"],"mep8il":["T195","T196","T197"],"1bfyjkt":["T198","T199"],"4tet1":["T198","T199"],"1vfe2cx":["T198","T199"],"1xd15aw":["T198","T199"],"1pgha9z":["T198","T199"],"jvfles":["T200","T201","T202","T203"],"k9n533":["T200","T201","T202","T203"],"6wg12v":["T200","T201","T202","T203"],"h74172":["T204","T205"],"1ouvrx3":["T206","T207"],"utb5wv":["T206","T207"],"hogu1":["T206","T207"],"k7j6lb":["T208"],"1wtwxzr":["T208"],"mg9jm9":["T208"],"1rkx1kv":["T209"],"13helmv":["T209"],"2yy8tf":["T209"],"16za05e":["T209"],"a7n87h":["T209"],"gbv7gt":["T210"],"ss7q1":["T210"],"v6b71n":["T210"],"18hdppx":["T211","T212","T213"],"1s2kdwd":["T211","T212","T213"],"c2q2zt":["T211","T212","T213"],"2fuqzk":["T211","T212","T213"],"8sgs0v":["T211","T212","T213"],"1ejnucp":["T214"],"11zi829":["T214"],"15uu6t1":["T214"],"171t5b8":["T214"],"1pf6wr":["T214"],"4vwhut":["T282"],"vws2b5":["T282"],"25q7yr":["T280","T281","T282"],"1ifkkuj":["T274","T275","T276","T309","T310"],"c6oj37":["T274","T275","T276","T309","T310"],"vnmw7b":["T274","T275","T276","T309","T310"],"10lxyoe":["T274","T275","T276","T309","T310"],"1tsthy9":["T274","T275","T276","T309","T310"],"xfbls5":["T311"],"1g0x3la":["T312"],"19ucsyu":["T312"],"6f1qn2":["T312"],"8rdkgi":["T313","T314"],"6yenmh":["T313","T314"],"5buxnl":["T313","T314"],"1q2jprs":["T315"],"q68j3g":["T315"],"17iiuh0":["T315"],"1fkfwvh":["T316","T317"],"mn4hv9":["T316","T317"],"fdhdfj":["T316","T317"],"8zx5hf":["T316","T317"],"yjg2r1":["T316","T317"],"s7a4n6":["T318"],"puw6p5":["T318"],"edvzjl":["T318"],"12h2jpx":["T319","T320","T321"],"b8nfh":["T319","T320","T321"],"z3m7jb":["T319","T320","T321"],"19mkyfv":["T319","T320","T321"],"4uwtit":["T319","T320","T321"],"1x45cq8":["T322"],"owvxyg":["T322"],"1fwz5mk":["T322"],"1metbfr":["T322"],"sexn2o":["T322"],"42pnpx":["T323","T324","T325"],"1plx1ul":["T323","T324","T325"],"14mdfjr":["T323","T324","T325"],"k5tea3":["T323","T324","T325"],"u4y3d1":["T323","T324","T325"],"fmqwyz":["T326","T327"],"ae4h6n":["T326","T327"],"uqi4jn":["T326","T327"],"1ufdf9x":["T326","T327"],"kosz0t":["T326","T327"],"4q2l73":["T326","T327"],"jossle":["T328","T329"],"i2d3qh":["T328","T329"],"aqw6b5":["T328","T329"],"w1lq8b":["T330","T331","T332","T333","T334"],"1y8r6gz":["T330","T331","T332","T333","T334"],"xpktl8":["T330","T331","T332","T333","T334"],"q8ux2i":["T330","T331","T332","T333","T334"],"1xku6gk":["T330","T331","T332","T333","T334"],"179sfkb":["T335","T336"],"qt22vf":["T335","T336"],"zuiba5":["T335","T336"],"a6bg5p":["T337","T338","T339"],"z1ldsl":["T337","T338","T339"],"ougwph":["T337","T338","T339"],"1rqr2a5":["T337","T338","T339"],"izrvm7":["T337","T338","T339"],"13gp8ei":["T355","T356","T357","T358"],"1eyk1c2":["T355","T356","T357","T358"],"13amkrq":["T355","T356","T357","T358"],"wshs6p":["T355","T356","T357","T358"],"xhtl12":["T355","T356","T357","T358"],"nmc1dn":["T360","T361","T362"],"ps69ir":["T360","T361","T362"],"17wzzp3":["T360","T361","T362"],"ry537i":["T360","T361","T362"],"1tuz33l":["T360","T361","T362"],"pgdeab":["T363","T364"],"4ca063":["T363","T364"],"16aaii7":["T363","T364"],"tzk5xi":["T363","T364"],"1sdz8eh":["T363","T364"],"fe53dw":["T365","T366","T367"],"da41xo":["T365","T366","T367"],"1gn7gzc":["T365","T366","T367"],"1yww4kb":["T365","T366","T367"],"16zc530":["T365","T366","T367"],"18v6idv":["T368","T369","T370"],"1vz6o9n":["T368","T369","T370"],"1p9bcq7":["T368","T369","T370"],"142xiiu":["T368","T369","T370"],"an0fnt":["T368","T369","T370"],"gvwwsw":["T371","T372","T373"],"hjdsx7":["T371","T372","T373"],"1nfzc7n":["T371","T372","T373"],"as63dl":["T374","T375"],"1yyjco1":["T374","T375"],"7ww9yd":["T374","T375"],"m0w0no":["T374","T375"],"1whl0zv":["T374","T375"],"r7zcih":["T392","T393","T394"],"5f24i9":["T392","T393","T394","T618"],"n8tqm9":["T392","T393","T394","T618"],"1ecwso3":["T392","T393","T394","T618"],"tj0b8p":["T395","T396","T397"],"3tq6o1":["T395","T396","T397"],"1bggi4w":["T395","T396","T397"],"12tutw6":["T395","T396","T397"],"1wy9z8w":["T395","T396","T397"],"97rsxj":["T398","T399"],"n8a0m7":["T398","T399"],"1q2t1fb":["T398","T399"],"16rf763":["T398","T399"],"1e47klh":["T398","T399"],"1szlagh":["T400","T401","T402"],"1b1xg7d":["T400","T401","T402"],"1e0u49b":["T400","T401","T402"],"1ehh9tf":["T400","T401","T402"],"13kiv25":["T400","T401","T402"],"1gt2jb9":["T403"],"1kjxdhp":["T403"],"1t65jrh":["T403"],"1yfv5hw":["T403"],"11f60zf":["T404","T405"],"1a6jm2n":["T404","T405"],"14atl2u":["T404","T405"],"1altasw":["T404","T405"],"xv3idm":["T404","T405"],"1yca6po":["T406","T407"],"10w9zqs":["T406","T407"],"jfhvr6":["T406","T407"],"lh9b24":["T406","T407"],"a6htf1":["T408","T409","T410"],"ekflyd":["T408","T409","T410"],"48a0x":["T408","T409","T410"],"1nyajs8":["T408","T409","T410"],"1m0dkdz":["T408","T409","T410"],"rvtjav":["T432"],"b46sgf":["T432"],"ts167v":["T432"],"h4qbey":["T432"],"1kg9mqt":["T432"],"15w5vz9":["T433","T434"],"17k6rcd":["T433","T434"],"c7rhqx":["T433","T434"],"vzvjkg":["T433","T434"],"15ludbj":["T433","T434"],"cy3y6g":["T435","T605","T606"],"ddumqk":["T435"],"1asihck":["T435","T605","T606"],"8feq51":["T436"],"g9i8zl":["T436"],"wjg70j":["T436","T671","T672","T673"],"kryhne":["T437"],"1580t8a":["T437"],"1yvbqhm":["T437"],"18vpi7t":["T438"],"otambx":["T438"],"k3hxqv":["T438"],"babqin":["T439","T440"],"a5yp1j":["T439","T440"],"tgblr7":["T439","T440"],"l594aq":["T439","T440"],"14myr65":["T439","T440"],"zj6znx":["T441","T442","T443"],"qxu8n9":["T441","T442","T443"],"1dsu7kx":["T441","T442","T443"],"xkkmko":["T441","T442","T443"],"dylbmf":["T441","T442","T443"],"1eajv43":["T444","T445"],"oy6xt7":["T444","T445"],"1irmixr":["T444","T445"],"1axf0mu":["T444","T445"],"1qyig2h":["T444","T445"],"ememnc":["T446","T447"],"16x9ik0":["T446","T447"],"vsj2gk":["T446","T447"],"13nfnkf":["T446","T447"],"120dh6w":["T446","T447"],"1lk23ld":["T448","T449"],"1we2b49":["T448","T449"],"1l8c059":["T448","T449"],"14ferrw":["T448","T449"],"twt6kj":["T448","T449"],"gloj9i":["T450","T668","T669","T670"],"65bbu6":["T450"],"tzy1iy":["T450","T668","T669","T670"],"7ms299":["T450"],"cnq8sa":["T450","T668","T669","T670"],"18mk1up":["T568","T569"],"1ec8bwd":["T559","T560","T588","T589","T590"],"1nhhz2t":["T559","T560","T588","T589","T590"],"1rsfvpt":["T559","T560","T588","T589","T590"],"hry0s8":["T559","T560","T588","T589","T590"],"1mabgdj":["T559","T560","T588","T589","T590"],"bqh5u6":["T599","T600"],"elpg85":["T599","T600"],"1o5l2m5":["T599","T600"],"1ee93ah":["T662","T663","T664","T665"],"1gmpiiq":["T662","T663","T664","T665"],"jhuvgi":["T662","T663","T664","T665"],"1isw2as":["TIA-S756"],"18blmqp":["TIA-S757"],"1vlwd0l":["TIA-S757"],"1yl5my1":["TIA-S757"],"dmw35c":["TIA-S758"],"1ox6u0c":["TIA-S758"],"10za8q8":["TIA-S758"],"1hu3k70":["TIA-S759"],"yfwtik":["TIA-S759"],"gh3h2o":["TIA-S760"],"t9k5gs":["TIA-S760"],"1uxzqsw":["TIA-S760"],"ehe4u4":["TIA-S761"],"121yx0":["TIA-S761"],"1q4679g":["TIA-S761"],"plk67p":["TIA-S761"],"1xbnlmy":["TIA-S761"],"kip4fa":["TIA-S766"],"olxhou":["TIA-S766"],"t8y7mi":["TIA-S766"],"1u7p1vx":["TIA-S766"],"1owdzwv":["TIA-S766"],"pwml6":["TIA-S766"],"1wvfj3m":["TIA-S770","TIA-S771","TIA-S772"],"17pqp0a":["TIA-S770","TIA-S771","TIA-S772"],"5lb026":["TIA-S770","TIA-S771","TIA-S772"],"o2rlzd":["TIA-S770","TIA-S771","TIA-S772"],"x797su":["TIA-S770","TIA-S771","TIA-S772"],"18rrsy5":["TIA-S775","TIA-S776"],"gt8r2d":["TIA-S775","TIA-S776"],"v9ox7l":["TIA-S775","TIA-S776"],"mzsio8":["TIA-S775","TIA-S776"],"1j0otav":["TIA-S775","TIA-S776"],"1o7sojc":["TIA-S777","TIA-S778"],"oueckg":["TIA-S777","TIA-S778"],"l1u2is":["TIA-S777","TIA-S778"],"vqxaan":["TIA-S777","TIA-S778"],"1td8wfs":["TIA-S777","TIA-S778"],"16a2nqf":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"flqf5b":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"cu6lij":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"t64mwn":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"2uw4dt":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"1t13hrl":["TIA-S804"],"gc0i4p":["TIA-S804"],"1u5rjx":["TIA-S804"],"3gbeho":["TIA-S804"],"ynnern":["TIA-S804"],"wuqulu":["TIA-S805"],"7p20ii":["TIA-S805"],"166iosu":["TIA-S805"],"96ozk9":["TIA-S805"],"1yfa9by":["TIA-S805"],"1dwo2sb":["TIA-S806","TIA-S807"],"p0wbgh":["TIA-S806","TIA-S807"],"jocx1t":["TIA-S806","TIA-S807"],"1lmmgk3":["TIA-S806","TIA-S807"],"yqyfrz":["TIA-S812","TIA-S813"],"l103zb":["TIA-S812","TIA-S813"],"8pvncz":["TIA-S812","TIA-S813"],"136kr6q":["TIA-S812","TIA-S813"],"4t70kt":["TIA-S812","TIA-S813"],"1o4ezcp":["TIA-S814","TIA-S815"],"1xkdklp":["TIA-S814","TIA-S815"],"1q93w9j":["TIA-S814","TIA-S815"],"1wkvia7":["TIA-S816","TIA-S817"],"1fhgrhz":["TIA-S816","TIA-S817"],"1y72q9f":["TIA-S816","TIA-S817"],"26f7iq":["TIA-S816","TIA-S817"],"mum6wt":["TIA-S816","TIA-S817"],"1vfquo3":["TIA-S818","TIA-S819"],"1xsi2az":["TIA-S818","TIA-S819"],"fr7zz3":["TIA-S818","TIA-S819"],"tzysfq":["TIA-S818","TIA-S819"],"1wamlp5":["TIA-S818","TIA-S819"],"agf3sp":["TIA-S838","TIA-S839","TIA-S840"],"1aqgcdt":["TIA-S838","TIA-S839","TIA-S840"],"g6up83":["TIA-S838","TIA-S839","TIA-S840"],"lkgj8v":["TIA-S838","TIA-S839","TIA-S840"],"x66l5l":["TIA-S838","TIA-S839","TIA-S840"],"l69oh6":["TIA-S841","TIA-S842","TIA-S843"],"1g9u3ge":["TIA-S841","TIA-S842","TIA-S843"],"1j06pe":["TIA-S841","TIA-S842","TIA-S843"],"1namya0":["TIA-S841","TIA-S842","TIA-S843"],"129gpha":["TIA-S841","TIA-S842","TIA-S843"],"medk3s":["TIA-S841","TIA-S842","TIA-S843"],"1i6bua5":["TIA-S844","TIA-S845","TIA-S846"],"19lxtmt":["TIA-S844","TIA-S845","TIA-S846"],"5hxext":["TIA-S844","TIA-S845","TIA-S846"],"151gifc":["TIA-S844","TIA-S845","TIA-S846"],"1372oev":["TIA-S844","TIA-S845","TIA-S846"],"1nsu545":["TIA-S847"],"1h4ei0h":["TIA-S847"],"1w4jnwz":["TIA-S847"],"19kcc9q":["TIA-S848","TIA-S849"],"1bozfo5":["TIA-S848","TIA-S849"],"drk9il":["TIA-S848","TIA-S849"],"hiyala":["TIA-S895"],"jncjkl":["TIA-S895"],"1y53xgt":["TIA-S895"],"953h7n":["S947","S949"],"sn47yj":["S947","S949"],"1urow1r":["S947","S949"],"soyvdi":["S947","S949"],"xm5nkh":["S947","S948","S949","S950","TIA-S903","TIA-S904"],"1ryen21":["S947","S949"],"2gexuo":["S948","S950"],"1xoebc":["S948","S950"],"1m4vfsc":["S948","S950"],"t0wuon":["S948","S950"],"16lkyhs":["S948","S950"],"1pmwlbh":["S951","S952"],"1ifayat":["S951","S952"],"syb7up":["S951","S952"],"vs1v8o":["S951","S952"],"fl45yv":["S951","S952"],"jgzm37":["S975","S976"],"m1dt97":["S975","S976"],"5em3hr":["S975","S976"],"1c85ypy":["S975","S976"],"1c3en2h":["S975","S976"],"eo6yu0":["T223","T224"],"1dyzgtv":["T223","T224"],"v2d5zv":["T223","T224"],"1sk1d9b":["T223","T224"],"aqnktf":["T223","T224"],"dfi4ul":["T223","T224"],"r3yk09":["T225","T226","T227","T228"],"jaoz1d":["T225","T226","T227","T228"],"1le85n8":["T225","T226","T227","T228"],"w859wi":["T225","T226","T227","T228"],"rwfyxo":["T225","T226","T227","T228"],"f4tulz":["T229","T230"],"w88le7":["T229","T230"],"1itemm3":["T229","T230"],"jpdx1m":["T229","T230"],"16cslgl":["T229","T230"],"pk5saz":["T231"],"9j5nz7":["T231"],"1mkoi9z":["T231"],"o5u7ri":["T231"],"927rj5":["T231"],"10xenf9":["T232"],"vorabh":["T232"],"i22xop":["T232"],"1v4a48w":["T232"],"1xlex1b":["T232"],"8n9ngd":["T233","T234","T235"],"1gq9jpx":["T233","T234","T235"],"1dkcykx":["T233","T234","T235"],"1254oxk":["T233","T234","T235"],"d1759j":["T233","T234","T235"],"w4ii5v":["T236"],"sxt4cb":["T236"],"npawgf":["T236"],"16h79ra":["T236"],"87obqh":["T236"],"18fzwel":["T237","T238"],"c9yg05":["T237","T238"],"1skik69":["T237","T238"],"irb5e0":["T237","T238"],"ms6ggn":["T237","T238"],"1dlmg8l":["T239","T240","T241"],"f7vbq5":["T239","T240","T241"],"3tgz55":["T239","T240","T241"],"1imvof4":["T239","T240","T241"],"g6144f":["T239","T240","T241"],"rqv8wn":["T264","T265","T266"],"uevbe7":["T264","T265","T266"],"1onjc63":["T264","T265","T266"],"usv1be":["T264","T265","T266"],"4livet":["T264","T265","T266"],"1y8jwbl":["T267","T268"],"19kbygl":["T267","T268"],"hl5zhr":["T267","T268"],"bdai3":["T269","T270","T271"],"18h788z":["T269","T270","T271"],"1wo66cn":["T269","T270","T271"],"z1rhwu":["T269","T270","T271"],"1q7z8ap":["T269","T270","T271"],"1omqofe":["T272","T273"],"1j8hd9m":["T272","T273"],"q2ryga":["T272","T273"],"pj0hmj":["T277","T278","T279"],"sppvg3":["T277","T278","T279"],"1xedebb":["T277","T278","T279"],"153jqgu":["T277","T278","T279"],"3p275d":["T277","T278","T279"],"4c1noh":["T280","T281"],"hdo3tl":["T280","T281"],"ptbyr1":["T280","T281"],"edvljg":["T280","T281"],"zrf3vr":["T465","T466"],"1h65w8f":["T465","T466"],"1gcnyqd":["T465","T466"],"1k7xefh":["T465","T466"],"17v0f67":["T465","T466"],"12liqyp":["T467","T468","T469"],"1wkdxsj":["T467","T468","T469"],"1i27cpb":["T467","T468","T469"],"12nvsjd":["T467","T468","T469"],"kastu9":["T467","T468","T469"],"1x6a3a1":["T467","T468","T469"],"1pgjszt":["T467","T468","T469"],"hh1rpc":["T467","T468","T469"],"1x36kuh":["T470","T471","T472"],"1w9pzxd":["T470","T471","T472"],"ct59t9":["T470","T471","T472"],"1ve5xhx":["T470","T471","T472"],"4z4vlz":["T470","T471","T472"],"1cgi1vq":["T473","T474","T475"],"1l4u1zw":["T473","T474","T475"],"1r7neoq":["T473","T474","T475"],"1d4mn44":["T473","T474","T475"],"18ww13f":["T476","T477","T478","T479"],"183ysjn":["T476","T477","T478","T479"],"qeca8f":["T476","T477","T478","T479"],"1u9mks3":["T476","T477","T478","T479"],"uqw1h9":["T476","T477","T478","T479"],"1oa6bfk":["T480","T481","T482","T483"],"1stv75k":["T480","T481","T482","T483"],"1l5hf7c":["T480","T481","T482","T483"],"17y9vs9":["T480","T481","T482","T483"],"h78g1f":["T480","T481","T482","T483"],"qpkiuz":["T480","T481","T482","T483"],"jj7m33":["T480","T481","T482","T483"],"1s3p9t2":["T480","T481","T482","T483"],"4sqdhv":["T484"],"1av44kb":["T484"],"zu6vsf":["T484"],"1sdvsjq":["T484"],"on2oi1":["T484"],"1mvk9a6":["T485","T486"],"ec7hy":["T485","T486"],"1rrt0s6":["T485","T486"],"15ozpnv":["T485","T486"],"14wurx":["T509","T510"],"1up1p5":["T509","T510"],"soabc5":["T509","T510"],"163aikv":["T511","T512"],"1bzox2t":["T511","T512"],"1uzfraf":["T511","T512"],"kbrlwb":["T511","T512"],"crcpth":["T511","T512"],"11bzn53":["T513"],"1j40azj":["T513"],"kmnmej":["T513"],"lddz0a":["T513"],"1nlofud":["T513","T657","T658"],"1t92c70":["T513"],"1fapsjo":["T513"],"158ek90":["T513"],"ssuxcy":["T514","T515"],"1502cwi":["T514","T515"],"c0hts9":["T514","T515"],"icaus5":["T516","T517","T518"],"qy5m69":["T516","T517","T518"],"1xu8s1v":["T516","T517","T518"],"dv8kn7":["T519","T520"],"1xdyxnh":["T521","T522"],"dtj0lh":["T521","T522"],"1sgozvf":["T521","T522"],"1hl4jwn":["T521","T522"],"i7k275":["T521","T522"],"hlo4wf":["T523","T524","T525"],"1d7o9if":["T523","T524","T525"],"8sy7sx":["T523","T524","T525"],"qj2lld":["T526","T527","T528"],"k18kq1":["T526","T527","T528"],"10ctqjh":["T526","T527","T528"],"12oh18c":["T526","T527","T528"],"1vvfopv":["T526","T527","T528"],"14h9d6v":["T553","T554"],"wq8tf7":["T553","T554"],"ynhpmg":["T553","T554"],"1vy6rlf":["T553","T554"],"zunr4r":["T555","T556"],"4lsiyb":["T555","T556"],"1j4kmwn":["T557","T558"],"dggsrz":["T561","T562"],"9y85uf":["T561","T562"],"yxnaxf":["T561","T562"],"q9cusy":["T561","T562"],"12zsp7h":["T561","T562"],"1jvt2co":["T563","T564"],"1qm9ru8":["T563","T564"],"1w9qq0k":["T563","T564"],"1j2q3v3":["T563","T564"],"1yd32dv":["T563","T564"],"170yeyw":["T563","T564"],"10ujztb":["T565"],"6aoa7":["T565"],"1lr7kk7":["T565"],"1yf1237":["T565"],"1j7jvea":["T565"],"loqvrx":["T565"],"8exvc3":["T566","T567"],"rwym2z":["T566","T567"],"183qrzz":["T566","T567"],"17fxufq":["T566","T567"],"15e6erd":["T566","T567"],"vthfth":["T570","T571"],"8mkdkt":["T570","T571"],"cgbwi1":["T570","T571"],"kfw2f4":["T570","T571"],"14udr0f":["T570","T571"],"1gubtvt":["T572","T573","T574","T575"],"1b5sish":["T572","T573","T574","T575"],"14ziwbz":["T572","T573","T574","T575","T601","T602","T603","T604"],"1s5civn":["T572","T573","T574","T575","T601","T602","T603","T604"],"1i44g2l":["T572","T573","T574","T575","T601","T602","T603","T604"],"1qbb2ln":["T572","T573","T574","T575"],"1aucaua":["TIA-S856"],"1tufziu":["TIA-S856"],"1l695cv":["TIA-S857"],"vu2agr":["TIA-S857"],"1298e4w":["TIA-S858"],"1inerw":["TIA-S858"],"jva6fk":["TIA-S858"],"ynoqr1":["TIA-S860"],"1osjezp":["TIA-S860"],"1pd8poh":["TIA-S860"],"g9ebqg":["TIA-S860"],"gwd22f":["TIA-S860"],"1jbjskt":["TIA-S861"],"56o3ad":["TIA-S861"],"29lw5d":["TIA-S861"],"1xveh9k":["TIA-S861"],"1wyxfb":["TIA-S861"],"13flipj":["TIA-S862","TIA-S863"],"1alxjm7":["TIA-S862","TIA-S863"],"12rd22j":["TIA-S862","TIA-S863"],"ec0dai":["TIA-S862","TIA-S863"],"ih6nol":["TIA-S862","TIA-S863"],"1lj5j0n":["TIA-S864","TIA-S865"],"1i0ir7j":["TIA-S864","TIA-S865"],"1ie6s4p":["TIA-S864","TIA-S865"],"1jqm2w9":["TIA-S866"],"2udu3h":["TIA-S866"],"1x3gyo7":["TIA-S866"],"109jeey":["TIA-S868","TIA-S869"],"67mq6q":["TIA-S868","TIA-S869"],"1pwlq8m":["TIA-S868","TIA-S869"],"8qety9":["TIA-S868","TIA-S869"],"198v6fa":["TIA-S868","TIA-S869"],"1x1en39":["TIA-S870","TIA-S871"],"35trql":["TIA-S870","TIA-S871"],"ai3w7t":["TIA-S870","TIA-S871"],"1k6lmog":["TIA-S870","TIA-S871"],"1dx563z":["TIA-S870","TIA-S871"],"1pajd9z":["TIA-S873"],"j1y7wv":["TIA-S873"],"nv4ot5":["TIA-S873"],"1gwz4f9":["TIA-S874"],"gzselp":["TIA-S874"],"ondlll":["TIA-S874"],"1oxljo0":["TIA-S874"],"yas8hb":["TIA-S874"],"abjdq5":["TIA-S877"],"1lfi1n9":["TIA-S877"],"l1ck0h":["TIA-S877"],"1dxanw8":["TIA-S877"],"v8swbr":["TIA-S877"],"1gi7nkz":["TIA-S898","TIA-S899"],"1083s8z":["TIA-S898","TIA-S899"],"vcwnlx":["TIA-S898","TIA-S899"],"v1onyz":["TIA-S903","TIA-S904"],"yvtpcj":["TIA-S903","TIA-S904"],"p7l2xj":["TIA-S903","TIA-S904"],"1l07xcu":["TIA-S903","TIA-S904"],"8vbh7":["TIA-S905","TIA-S906"],"1mehg8r":["TIA-S905","TIA-S906"],"4d8fl9":["TIA-S905","TIA-S906"],"9wjmu3":["TIA-S921","TIA-S922","TIA-S923"],"107wki7":["TIA-S921","TIA-S922","TIA-S923"],"7227n7":["TIA-S921","TIA-S922","TIA-S923"],"1c7fvoz":["TIA-S924","TIA-S925","TIA-S926"],"1s35gkn":["TIA-S924","TIA-S925","TIA-S926"],"7nltej":["TIA-S924","TIA-S925","TIA-S926"],"vay88f":["TIA-S927"],"1gyafev":["TIA-S927"],"1pbdx41":["TIA-S927"],"2wcdqv":["TIA-S934"],"z1948f":["TIA-S934"],"iyx5wb":["TIA-S934"],"1lspmi2":["TIA-S934"],"1e13e4l":["TIA-S934"],"1ud1dvn":["TIA-S935","TIA-S936","TIA-S937"],"soh0tn":["TIA-S935","TIA-S936","TIA-S937"],"b8qwqe":["TIA-S935","TIA-S936","TIA-S937"],"1tg6qs9":["TIA-S935","TIA-S936","TIA-S937"],"1hjuqfz":["TIA-S938"],"10y3aqv":["TIA-S938"],"n26iv7":["TIA-S938"],"1qu4336":["TIA-S938"],"1b0y08d":["TIA-S938"],"pgcx34":["T591","T592","T593"],"q2qu63":["T591","T592","T593"],"1xuf99d":["T591","T592","T593"],"1pkulr7":["T591","T592","T593"],"1s0su7z":["T594","T595"],"7n7w9t":["T594","T595"],"9ynae2":["T594","T595"],"lfkecp":["T594","T595"],"qw65wx":["T596","T597","T598"],"1mp9wfx":["T596","T597","T598"],"d5g08z":["T596","T597","T598"],"1eoadgp":["T601","T602","T603","T604"],"1qvy0ml":["T605","T606"],"ef6omb":["T618"],"17m3f9p":["T618"],"1452cv7":["T618"],"a8mn96":["T618"],"a5ph6y":["T618"],"q7hky9":["T619","T620","T621"],"8v99d5":["T619","T620","T621"],"5177ob":["T619","T620","T621"],"1ozy8jr":["T619","T620","T621"],"6tx9gh":["T619","T620","T621"],"f1h74n":["T623","T624"],"1x0f6qj":["T623","T624"],"15b35l1":["T623","T624"],"a9bt3d":["T625","T626"],"mmf8qo":["T625","T626"],"1gg91ib":["T625","T626"],"yrpigc":["T627","T628","T629","T630"],"y62uu8":["T627","T628","T629","T630"],"1viqsjo":["T627","T628","T629","T630"],"ilmcd9":["T627","T628","T629","T630"],"1p37bw9":["T631","T632"],"1t19hxh":["T631","T632"],"wr9wff":["T631","T632"],"1l2jru6":["T655","T656"],"yk7b4u":["T655","T656"],"13ysfl3":["T655","T656"],"1a5h3mj":["T655","T656"],"14axvhx":["T655","T656"],"avpqhd":["T657","T658"],"n2dikw":["T659"],"1cswrkx":["T659"],"1yb17hi":["T659"],"1cq1dq8":["T659"],"upgbju":["T659"],"1evqog3":["T660","T661"],"3wtezf":["T660","T661"],"yaomh7":["T660","T661"],"1jy1ion":["T660","T661"],"1j6y4nl":["T660","T661"],"7tk3vx":["T667"],"rc0cuj":["T667"],"e97m0l":["T667"],"1ok5y4q":["T671","T672","T673"],"l7qx2e":["T671","T672","T673"],"13ug7au":["T671","T672","T673"],"1y3dm6l":["T572","T573","T574","T575"],"lwhl5x":["T572","T573","T574","T575"],"1s6fpd1":["T572","T573","T574","T575"],"1oddod":["T572","T573","T574","T575"]};
// Customer-facing color and size options only; private supplier names and costs are not stored here.
const TIARA_ORDER_OPTIONS_20261219 = {"N260111":[{"colors":["크림","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"N260118":[{"colors":["핑크","아이보리"],"size":"FREE","label":"상품"}],"N260119":[{"colors":["그린","퍼플","블루"],"size":"FREE","label":"상의"},{"colors":["아이보리","베이지","핑크","퍼플","블루","민트","블랙"],"size":"FREE","label":"가디건"}],"N260150":[{"colors":["베이지","블랙","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"N260151":[{"colors":["베이지","블랙","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"N260152":[{"colors":["베이지","블랙","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"N260153":[{"colors":["베이지","블랙","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"N260218":[{"colors":["아이보리","블랙","핑크","소라"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"N260222":[{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"N260224":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"S662":[{"colors":["아이보리","베이지","블랙","핑크"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"S663":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"S664":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"S665":[{"colors":["블루","베이지","옐로우","브라운"],"size":"55(S) / 66(M)","label":"상품"}],"S667":[{"colors":["블루","베이지","옐로우","브라운"],"size":"55(S) / 66(M)","label":"상품"}],"S668":[{"colors":["블루","베이지","옐로우","브라운"],"size":"55(S) / 66(M)","label":"상품"}],"S669":[{"colors":["블루","베이지","옐로우","브라운"],"size":"55(S) / 66(M)","label":"상품"}],"S676":[{"colors":["아이보리","핑크"],"size":"FREE","label":"상품"}],"S677":[{"colors":["아이보리","핑크"],"size":"FREE","label":"상품"}],"S678":[{"colors":["핑크","소라","크림"],"size":"55(S) / 66(M)","label":"상품"}],"S679":[{"colors":["핑크","소라","크림"],"size":"55(S) / 66(M)","label":"상품"}],"S680":[{"colors":["핑크","소라","크림"],"size":"55(S) / 66(M)","label":"상품"}],"S681":[{"colors":["아이보리","소라"],"size":"55(S) / 66(M)","label":"상품"}],"S682":[{"colors":["아이보리","소라"],"size":"55(S) / 66(M)","label":"상품"}],"S701":[{"colors":["베이지","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"S702":[{"colors":["베이지","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"S703":[{"colors":["옐로우","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"S704":[{"colors":["옐로우","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"S705":[{"colors":["옐로우","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"S706":[{"colors":["블루","핑크","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"S707":[{"colors":["블루","핑크","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"S708":[{"colors":["블루","핑크","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"S711":[{"colors":["아이보리","블랙"],"size":"","label":"상품"}],"S712":[{"colors":["아이보리","블랙"],"size":"","label":"상품"}],"S713":[{"colors":["블랙","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"S716":[{"colors":["블랙","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"S714":[{"colors":["핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"S715":[{"colors":["핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"S717":[{"colors":["옐로우","블루"],"size":"55(S) / 66(M)","label":"상품"}],"S718":[{"colors":["옐로우","블루"],"size":"55(S) / 66(M)","label":"상품"}],"S737":[{"colors":["아이보리","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","핑크","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"S738":[{"colors":["아이보리","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","핑크","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"S739":[{"colors":["아이보리","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"S740":[{"colors":["아이보리","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"S741":[{"colors":["베이지","블랙"],"size":"FREE","label":"상의"},{"colors":["베이지","블랙","브라운"],"size":"55(S) / 66(M)","label":"하의"}],"S742":[{"colors":["베이지","블랙"],"size":"FREE","label":"상의"},{"colors":["베이지","블랙","브라운"],"size":"55(S) / 66(M)","label":"하의"}],"S743":[{"colors":["아이보리","블랙","블루"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙"],"size":"FREE","label":"하의"}],"S744":[{"colors":["아이보리","블랙","블루"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙"],"size":"FREE","label":"하의"}],"S745":[{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"S746":[{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"S747":[{"colors":["아이보리","베이지","블랙","그레이"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"하의"}],"S748":[{"colors":["아이보리","베이지","블랙","그레이"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"하의"}],"S749":[{"colors":["아이보리","베이지","블랙","그레이"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"하의"}],"S750":[{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"S751":[{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"S752":[{"colors":["아이보리","블랙","핑크","크림"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","핑크","크림"],"size":"55(S) / 66(M)","label":"하의"}],"S753":[{"colors":["아이보리","블랙","핑크","크림"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","핑크","크림"],"size":"55(S) / 66(M)","label":"하의"}],"S754":[{"colors":["아이보리","블랙","핑크","크림"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","핑크","크림"],"size":"55(S) / 66(M)","label":"하의"}],"S755":[{"colors":["아이보리","블랙","핑크","크림"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","핑크","크림"],"size":"55(S) / 66(M)","label":"하의"}],"S973":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"S974":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"S979":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"S980":[{"colors":["블랙","그레이","네이비"],"size":"55(S) / 66(M)","label":"상품"}],"S981":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"S983":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"S984":[{"colors":["화이트"],"size":"55(S) / 66(M)","label":"상품"}],"S985":[{"colors":["화이트","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"S986":[{"colors":["화이트","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"S987":[{"colors":["화이트","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"S988":[{"colors":["화이트×블랙 레이스"],"size":"55(S) / 66(M)","label":"상품"}],"S989":[{"colors":["크림"],"size":"55(S) / 66(M)","label":"상품"}],"S993":[{"colors":["화이트"],"size":"55(S) / 66(M)","label":"상품"}],"S994":[{"colors":["베이지","아이보리","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"S995":[{"colors":["베이지","아이보리","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"S996":[{"colors":["베이지","아이보리","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"SEP09-S980":[{"colors":["화이트+그레이 타이","화이트+블랙 타이"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["그레이","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"SEP09-S981":[{"colors":["화이트+그레이 타이","화이트+블랙 타이"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["그레이","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"SEP09-S982":[{"colors":["화이트","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T013":[{"colors":["아이보리","민트"],"size":"55(S) / 66(M)","label":"상품"}],"T014":[{"colors":["아이보리","민트"],"size":"55(S) / 66(M)","label":"상품"}],"T015":[{"colors":["아이보리","핑크","블랙"],"size":"FREE","label":"상품"}],"T016":[{"colors":["아이보리","핑크","블랙"],"size":"FREE","label":"상품"}],"T017":[{"colors":["아이보리","핑크","블랙"],"size":"FREE","label":"상품"}],"T018":[{"colors":["핑크","아이보리","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T019":[{"colors":["핑크","아이보리","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T020":[{"colors":["핑크","아이보리","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T021":[{"colors":["아이보리","핑크","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T022":[{"colors":["아이보리","핑크","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T023":[{"colors":["아이보리","핑크","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T024":[{"colors":["베이지","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T025":[{"colors":["베이지","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T026":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"하의"}],"T027":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"하의"}],"T040":[{"colors":["아이보리","베이지","핑크","소라","연두","라벤더"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"하의"}],"T041":[{"colors":["아이보리","베이지","핑크","소라","연두","라벤더"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"하의"}],"T042":[{"colors":["아이보리","베이지","핑크","소라","연두","라벤더"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"하의"}],"T043":[{"colors":["아이보리","베이지","핑크","라벤더"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","핑크"],"size":"55(S) / 66(M)","label":"하의"}],"T044":[{"colors":["아이보리","베이지","핑크","라벤더"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","핑크"],"size":"55(S) / 66(M)","label":"하의"}],"T045":[{"colors":["블랙","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"하의"}],"T046":[{"colors":["블랙","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"하의"}],"T047":[{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지","그레이","차콜"],"size":"55(S) / 66(M)","label":"하의"}],"T048":[{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지","그레이","차콜"],"size":"55(S) / 66(M)","label":"하의"}],"T049":[{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지","그레이","차콜"],"size":"55(S) / 66(M)","label":"하의"}],"T050":[{"colors":["화이트"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"하의"}],"T051":[{"colors":["베이지"],"size":"55(S) / 66(M)","label":"재킷"},{"colors":["베이지"],"size":"55(S) / 66(M)","label":"원피스"}],"T052":[{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["핑크","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T053":[{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["핑크","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T054":[{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["핑크","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T070":[{"colors":["아이보리","베이지","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"T071":[{"colors":["아이보리","베이지","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"T072":[{"colors":["아이보리","베이지","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"T074":[{"colors":["아이보리","블랙","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"T075":[{"colors":["아이보리","블랙","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"T076":[{"colors":["아이보리","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T077":[{"colors":["아이보리","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T078":[{"colors":["아이보리","핑크","그레이","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","핑크","소라","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T079":[{"colors":["아이보리","핑크","그레이","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","핑크","소라","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T080":[{"colors":["아이보리","핑크","그레이","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","핑크","소라","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T081":[{"colors":["아이보리","핑크","그레이","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","핑크","소라","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T082":[{"colors":["핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T083":[{"colors":["민트","아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T084":[{"colors":["민트","아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T085":[{"colors":["민트","아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T105":[{"colors":["블랙","와인","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T106":[{"colors":["블랙","와인","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T107":[{"colors":["블랙","와인","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T108":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T109":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T110":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T111":[{"colors":["아이보리","베이지","청록"],"size":"55(S) / 66(M)","label":"상품"}],"T112":[{"colors":["아이보리","베이지","청록"],"size":"55(S) / 66(M)","label":"상품"}],"T113":[{"colors":["아이보리","베이지","청록"],"size":"55(S) / 66(M)","label":"상품"}],"T114":[{"colors":["아이보리","소라","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","베이지","그레이"],"size":"55(S) / 66(M)","label":"하의"}],"T115":[{"colors":["아이보리","소라","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","베이지","그레이"],"size":"55(S) / 66(M)","label":"하의"}],"T116":[{"colors":["아이보리","소라","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","베이지","그레이"],"size":"55(S) / 66(M)","label":"하의"}],"T117":[{"colors":["브라운"],"size":"55(S) / 66(M)","label":"재킷"},{"colors":["아이보리","베이지","브라운"],"size":"55(S) / 66(M)","label":"원피스"}],"T117-ALT":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T118":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T119":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T120":[{"colors":["아이보리","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","베이지","그레이","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T121":[{"colors":["아이보리","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","베이지","그레이","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T141":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"하의"}],"T142":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"하의"}],"T143":[{"colors":["아이보리","베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","베이지","브라운","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T144":[{"colors":["아이보리","베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","베이지","브라운","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T145":[{"colors":["아이보리","베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","베이지","브라운","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T146":[{"colors":["아이보리","베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","베이지","브라운","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T147":[{"colors":["아이보리","블랙","그레이","차콜"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T148":[{"colors":["아이보리","블랙","그레이","차콜"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T149":[{"colors":["아이보리","블랙","그레이","차콜"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T150":[{"colors":["아이보리","블랙","그레이","차콜"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T151":[{"colors":["크림 트위드"],"size":"55(S) / 66(M)","label":"세트"},{"colors":["아이보리","핑크","소라","블랙"],"size":"55(S) / 66(M)","label":"상의"}],"T152":[{"colors":["블랙","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T153":[{"colors":["블랙","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T154":[{"colors":["아이보리","핑크","퍼플","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T155":[{"colors":["아이보리","핑크","퍼플","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T156":[{"colors":["아이보리","핑크","퍼플","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T157":[{"colors":["아이보리","핑크","퍼플","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T179":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["블랙","브라운"],"size":"55(S) / 66(M)","label":"하의"}],"T180":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["블랙","브라운"],"size":"55(S) / 66(M)","label":"하의"}],"T181":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T182":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T183":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T184":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T185":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T186":[{"colors":["베이지","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T187":[{"colors":["베이지","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T188":[{"colors":["아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T189":[{"colors":["베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T190":[{"colors":["핑크","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"T191":[{"colors":["핑크","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"T192":[{"colors":["아이보리+네이비","그레이","네이비"],"size":"55(S) / 66(M)","label":"상품"}],"T193":[{"colors":["아이보리+네이비","그레이","네이비"],"size":"55(S) / 66(M)","label":"상품"}],"T194":[{"colors":["아이보리+네이비","그레이","네이비"],"size":"55(S) / 66(M)","label":"상품"}],"T195":[{"colors":["블루","베이지","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T196":[{"colors":["블루","베이지","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T197":[{"colors":["블루","베이지","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T198":[{"colors":["아이보리","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T199":[{"colors":["아이보리","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T200":[{"colors":["아이보리","소라","네이비","브라운"],"size":"55(S) / 66(M)","label":"상품"}],"T201":[{"colors":["아이보리","소라","네이비","브라운"],"size":"55(S) / 66(M)","label":"상품"}],"T202":[{"colors":["아이보리","소라","네이비","브라운"],"size":"55(S) / 66(M)","label":"상품"}],"T203":[{"colors":["아이보리","소라","네이비","브라운"],"size":"55(S) / 66(M)","label":"상품"}],"T204":[{"colors":["블루","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T205":[{"colors":["블루","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T206":[{"colors":["아이보리","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T207":[{"colors":["아이보리","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T208":[{"colors":["핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T209":[{"colors":["화이트"],"size":"55(S) / 66(M)","label":"상품"}],"T210":[{"colors":["옐로우"],"size":"55(S) / 66(M)","label":"상품"}],"T211":[{"colors":["아이보리","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"T212":[{"colors":["아이보리","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"T213":[{"colors":["아이보리","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"T214":[{"colors":["핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T282":[{"colors":["아이보리","블랙","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"T309":[{"colors":["베이지","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T310":[{"colors":["베이지","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T311":[{"colors":["화이트"],"size":"55(S) / 66(M)","label":"상품"}],"T312":[{"colors":["블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T313":[{"colors":["블랙","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T314":[{"colors":["블랙","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T315":[{"colors":["핑크"],"size":"FREE","label":"상품"}],"T316":[{"colors":["아이보리","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T317":[{"colors":["아이보리","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T318":[{"colors":["차콜"],"size":"55(S) / 66(M)","label":"상품"}],"T319":[{"colors":["아이보리","베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","핑크","소라"],"size":"55(S) / 66(M)","label":"하의"}],"T320":[{"colors":["아이보리","베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","핑크","소라"],"size":"55(S) / 66(M)","label":"하의"}],"T321":[{"colors":["아이보리","베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","핑크","소라"],"size":"55(S) / 66(M)","label":"하의"}],"T322":[{"colors":["크림"],"size":"55(S) / 66(M)","label":"상품"}],"T323":[{"colors":["아이보리","연베이지","카멜","블랙"],"size":"FREE","label":"상의"},{"colors":["베이지","브라운","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T324":[{"colors":["아이보리","연베이지","카멜","블랙"],"size":"FREE","label":"상의"},{"colors":["베이지","브라운","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T325":[{"colors":["아이보리","연베이지","카멜","블랙"],"size":"FREE","label":"상의"},{"colors":["베이지","브라운","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T326":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T327":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T328":[{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T329":[{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T330":[{"colors":["아이보리","연베이지","모카","카멜","브라운","차콜","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","핑크","카멜","브라운","와인","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T331":[{"colors":["아이보리","연베이지","모카","카멜","브라운","차콜","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","핑크","카멜","브라운","와인","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T332":[{"colors":["아이보리","연베이지","모카","카멜","브라운","차콜","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","핑크","카멜","브라운","와인","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T333":[{"colors":["아이보리","연베이지","모카","카멜","브라운","차콜","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","핑크","카멜","브라운","와인","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T334":[{"colors":["아이보리","연베이지","모카","카멜","브라운","차콜","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","핑크","카멜","브라운","와인","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T335":[{"colors":["아이보리","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T336":[{"colors":["아이보리","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T337":[{"colors":["아이보리","베이지","소라","핑크"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"하의"}],"T338":[{"colors":["아이보리","베이지","소라","핑크"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"하의"}],"T339":[{"colors":["아이보리","베이지","소라","핑크"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"하의"}],"T355":[{"colors":["아이보리","블랙","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"T356":[{"colors":["아이보리","블랙","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"T357":[{"colors":["아이보리","블랙","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"T358":[{"colors":["아이보리","블랙","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"T360":[{"colors":["핑크","블랙","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T361":[{"colors":["핑크","블랙","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T362":[{"colors":["핑크","블랙","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T363":[{"colors":["라벤더","블루"],"size":"55(S) / 66(M)","label":"상품"}],"T364":[{"colors":["라벤더","블루"],"size":"55(S) / 66(M)","label":"상품"}],"T365":[{"colors":["화이트","블랙","라벤더"],"size":"55(S) / 66(M)","label":"상품"}],"T366":[{"colors":["화이트","블랙","라벤더"],"size":"55(S) / 66(M)","label":"상품"}],"T367":[{"colors":["화이트","블랙","라벤더"],"size":"55(S) / 66(M)","label":"상품"}],"T368":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T369":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T370":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T371":[{"colors":["아이보리","옐로우","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T372":[{"colors":["아이보리","옐로우","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T373":[{"colors":["아이보리","옐로우","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T374":[{"colors":["아이보리","레드 체크"],"size":"55(S) / 66(M)","label":"상품"}],"T375":[{"colors":["아이보리","레드 체크"],"size":"55(S) / 66(M)","label":"상품"}],"T392":[{"colors":["아이보리","베이지","브라운"],"size":"FREE","label":"상의"},{"colors":["아이보리","베이지","카멜","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T393":[{"colors":["아이보리","베이지","브라운"],"size":"FREE","label":"상의"},{"colors":["아이보리","베이지","카멜","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T394":[{"colors":["아이보리","베이지","브라운"],"size":"FREE","label":"상의"},{"colors":["아이보리","베이지","카멜","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T395":[{"colors":["베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T396":[{"colors":["베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T397":[{"colors":["베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T398":[{"colors":["아이보리","옐로우","핑크","소라"],"size":"FREE","label":"상의"},{"colors":["핑크","소라"],"size":"55(S) / 66(M)","label":"하의"}],"T399":[{"colors":["아이보리","옐로우","핑크","소라"],"size":"FREE","label":"상의"},{"colors":["핑크","소라"],"size":"55(S) / 66(M)","label":"하의"}],"T400":[{"colors":["아이보리","핑크","베이지","진베이지","블랙"],"size":"FREE","label":"상의"},{"colors":["연베이지","브라운","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T401":[{"colors":["아이보리","핑크","베이지","진베이지","블랙"],"size":"FREE","label":"상의"},{"colors":["연베이지","브라운","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T402":[{"colors":["아이보리","핑크","베이지","진베이지","블랙"],"size":"FREE","label":"상의"},{"colors":["연베이지","브라운","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T403":[{"colors":["체크"],"size":"55(S) / 66(M)","label":"상품"}],"T404":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T405":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T406":[{"colors":["아이보리","옐로우","소라","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T407":[{"colors":["아이보리","옐로우","소라","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T408":[{"colors":["아이보리","블랙","민트"],"size":"55(S) / 66(M)","label":"상품"}],"T409":[{"colors":["아이보리","블랙","민트"],"size":"55(S) / 66(M)","label":"상품"}],"T410":[{"colors":["아이보리","블랙","민트"],"size":"55(S) / 66(M)","label":"상품"}],"T432":[{"colors":["체크"],"size":"55(S) / 66(M)","label":"상품"}],"T433":[{"colors":["아이보리","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T434":[{"colors":["아이보리","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T435":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T436":[{"colors":["아이보리","핑크","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T437":[{"colors":["아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T438":[{"colors":["핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T439":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T440":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T441":[{"colors":["아이보리","핑크","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T442":[{"colors":["아이보리","핑크","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T443":[{"colors":["아이보리","핑크","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T444":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T445":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T446":[{"colors":["실버","골드"],"size":"55(S) / 66(M)","label":"상품"}],"T447":[{"colors":["실버","골드"],"size":"55(S) / 66(M)","label":"상품"}],"T448":[{"colors":["블랙","연베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T449":[{"colors":["블랙","연베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T450":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T568":[{"colors":["아이보리","베이지","브라운"],"size":"FREE","label":"상품"}],"T569":[{"colors":["아이보리","베이지","브라운"],"size":"FREE","label":"상품"}],"T588":[{"colors":["차콜","베이지","보르도"],"size":"55(S) / 66(M)","label":"상품"}],"T589":[{"colors":["차콜","베이지","보르도"],"size":"55(S) / 66(M)","label":"상품"}],"T590":[{"colors":["차콜","베이지","보르도"],"size":"55(S) / 66(M)","label":"상품"}],"T599":[{"colors":["그레이","올블랙"],"size":"FREE","label":"상품"}],"T600":[{"colors":["그레이","올블랙"],"size":"FREE","label":"상품"}],"T662":[{"colors":["아이보리","핑크","베이지","소라"],"size":"55(S) / 66(M)","label":"상품"}],"T663":[{"colors":["아이보리","핑크","베이지","소라"],"size":"55(S) / 66(M)","label":"상품"}],"T664":[{"colors":["아이보리","핑크","베이지","소라"],"size":"55(S) / 66(M)","label":"상품"}],"T665":[{"colors":["아이보리","핑크","베이지","소라"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S756":[{"colors":["아이보리","옐로우","소라","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S757":[{"colors":["소라","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S758":[{"colors":["핑크","베이지","네이비"],"size":"FREE","label":"상품"}],"TIA-S759":[{"colors":["아이보리","옐로우","핑크","소라"],"size":"FREE","label":"상품"}],"TIA-S760":[{"colors":["아이보리","크림","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S761":[{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S766":[{"colors":["블루","베이지","화이트"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S770":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S771":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S772":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S775":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S776":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S777":[{"colors":["연베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S778":[{"colors":["연베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S799":[{"colors":["아이보리","베이지","핑크","소라","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","베이지","핑크","그레이"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S800":[{"colors":["아이보리","베이지","핑크","소라","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","베이지","핑크","그레이"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S801":[{"colors":["아이보리","베이지","핑크","소라","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","베이지","핑크","그레이"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S802":[{"colors":["아이보리","베이지","핑크","소라","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","베이지","핑크","그레이"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S803":[{"colors":["아이보리","베이지","핑크","소라","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","베이지","핑크","그레이"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S804":[{"colors":["아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S805":[{"colors":["핑크"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S806":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S807":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S812":[{"colors":["도트","소라"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S813":[{"colors":["도트","소라"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S814":[{"colors":["소라+화이트","올화이트"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S815":[{"colors":["소라+화이트","올화이트"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S816":[{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S817":[{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S818":[{"colors":["아이보리","블랙"],"size":"FREE","label":"상품"}],"TIA-S819":[{"colors":["아이보리","블랙"],"size":"FREE","label":"상품"}],"TIA-S838":[{"colors":["아이보리","블랙","핑크"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","크림"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S839":[{"colors":["아이보리","블랙","핑크"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","크림"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S840":[{"colors":["아이보리","블랙","핑크"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","크림"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S841":[{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S842":[{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S843":[{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S844":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S845":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S846":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S847":[{"colors":["그레이 스트라이프"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S848":[{"colors":["크림","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S849":[{"colors":["크림","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S895":[{"colors":["핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T591":[{"colors":["베이지","아이보리","핑크"],"size":"55(S) / 66(M)","label":"세트"}],"T592":[{"colors":["베이지","아이보리","핑크"],"size":"55(S) / 66(M)","label":"세트"}],"T593":[{"colors":["베이지","아이보리","핑크"],"size":"55(S) / 66(M)","label":"세트"}],"T594":[{"colors":[],"size":"55(S) / 66(M)","label":"세트"}],"T595":[{"colors":[],"size":"55(S) / 66(M)","label":"세트"}],"T596":[{"colors":[],"size":"55(S) / 66(M)","label":"원피스"}],"T597":[{"colors":[],"size":"55(S) / 66(M)","label":"원피스"}],"T598":[{"colors":[],"size":"55(S) / 66(M)","label":"원피스"}],"T601":[{"colors":[],"size":"55(S) / 66(M)","label":"하의"},{"colors":["아이보리","핑크","소라","블랙"],"size":"55(S) / 66(M)","label":"상의"}],"T602":[{"colors":[],"size":"55(S) / 66(M)","label":"하의"},{"colors":["아이보리","핑크","소라","블랙"],"size":"55(S) / 66(M)","label":"상의"}],"T603":[{"colors":[],"size":"55(S) / 66(M)","label":"하의"},{"colors":["아이보리","핑크","소라","블랙"],"size":"55(S) / 66(M)","label":"상의"}],"T604":[{"colors":[],"size":"55(S) / 66(M)","label":"하의"},{"colors":["아이보리","핑크","소라","블랙"],"size":"55(S) / 66(M)","label":"상의"}],"T605":[{"colors":[],"size":"55(S) / 66(M)","label":"세트"}],"T606":[{"colors":[],"size":"55(S) / 66(M)","label":"세트"}],"T618":[{"colors":[],"size":"FREE","label":"베스트"},{"colors":[],"size":"FREE","label":"상의"},{"colors":[],"size":"55(S) / 66(M)","label":"하의"}],"T619":[{"colors":["아이보리","핑크","브라운","그레이","블랙"],"size":"FREE","label":"상의"},{"colors":["카멜","브라운","블랙"],"size":"","label":"하의"}],"T620":[{"colors":["아이보리","핑크","브라운","그레이","블랙"],"size":"FREE","label":"상의"},{"colors":["카멜","브라운","블랙"],"size":"","label":"하의"}],"T621":[{"colors":["아이보리","핑크","브라운","그레이","블랙"],"size":"FREE","label":"상의"},{"colors":["카멜","브라운","블랙"],"size":"","label":"하의"}],"T623":[{"colors":["아이보리","블랙","크림"],"size":"55(S) / 66(M)","label":"원피스"}],"T624":[{"colors":["아이보리","블랙","크림"],"size":"55(S) / 66(M)","label":"원피스"}],"T625":[{"colors":["크림","핑크"],"size":"FREE","label":"세트"}],"T626":[{"colors":["크림","핑크"],"size":"FREE","label":"세트"}],"T627":[{"colors":["골드","레드","브라운","블랙"],"size":"55(S) / 66(M)","label":"원피스"}],"T628":[{"colors":["골드","레드","브라운","블랙"],"size":"55(S) / 66(M)","label":"원피스"}],"T629":[{"colors":["골드","레드","브라운","블랙"],"size":"55(S) / 66(M)","label":"원피스"}],"T630":[{"colors":["골드","레드","브라운","블랙"],"size":"55(S) / 66(M)","label":"원피스"}],"T631":[{"colors":["핑크","베이지"],"size":"FREE","label":"원피스"}],"T632":[{"colors":["핑크","베이지"],"size":"FREE","label":"원피스"}],"T655":[{"colors":["베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T656":[{"colors":["베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T657":[{"colors":["민트","블랙"],"size":"55(S) / 66(M)","label":"세트"}],"T658":[{"colors":["민트","블랙"],"size":"55(S) / 66(M)","label":"세트"}],"T659":[{"colors":["레드","블랙 체크"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"하의"}],"T660":[{"colors":["아이보리","베이지","브라운","그레이"],"size":"FREE","label":"상의"},{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T661":[{"colors":["아이보리","베이지","브라운","그레이"],"size":"FREE","label":"상의"},{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T667":[{"colors":["브라운"],"size":"55(S) / 66(M)","label":"세트"}],"T668":[{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"원피스"}],"T669":[{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"원피스"}],"T670":[{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"원피스"}],"T671":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T672":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T673":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}]};
const TIARA_MEASUREMENT_REVIEW_CODES_20261219 = new Set(["S979","T015","T016","T017","TIA-S756","TIA-S777","TIA-S778"]);


function applyTiaraOrderOptions(p) {
  const options = TIARA_ORDER_OPTIONS_20261219[codeOf(p)];
  if (!Array.isArray(options) || !options.length) return p;
  const sizes = [...new Set(options.map(o => o.size).filter(Boolean))];
  const next = { ...p, tiaraOrderOptions: options, tiaraMeasurementConflict: TIARA_MEASUREMENT_REVIEW_CODES_20261219.has(codeOf(p)) };
  if (sizes.length && options.every(o => o.size)) {
    next.size = sizes.length === 1 ? sizes[0] : '구성별 사이즈 참조';
    if (options.length > 1) next.sizeComponents = options.map(o => o.label + ' ' + o.size).join(' · ');
  }
  return next;
}
function tiaraOrderOptionsBlock(p) {
  const options = p.tiaraOrderOptions;
  if (!Array.isArray(options) || !options.length) return '';
  const labelMap = {
    ko: {상품:'상품',상의:'상의',하의:'하의',재킷:'재킷',원피스:'원피스',세트:'세트',가디건:'가디건',베스트:'베스트',구성품:'구성품'},
    en: {상품:'Item',상의:'Top',하의:'Bottom',재킷:'Jacket',원피스:'Dress',세트:'Set',가디건:'Cardigan',베스트:'Vest',구성품:'Component'},
    zh: {상품:'商品',상의:'上装',하의:'下装',재킷:'外套',원피스:'连衣裙',세트:'套装',가디건:'开衫',베스트:'马甲',구성품:'单品'},
    ja: {상품:'商品',상의:'トップス',하의:'ボトムス',재킷:'ジャケット',원피스:'ワンピース',세트:'セット',가디건:'カーディガン',베스트:'ベスト',구성품:'構成品'}
  };
  const headings = {ko:'컬러 및 사이즈 구성',en:'Color and size options',zh:'颜色及尺码选项',ja:'カラー・サイズ展開'};
  const note = {ko:'컬러 및 사이즈별 재고는 문의해 주세요.',en:'Please enquire about availability by color and size.',zh:'各颜色及尺码的库存请咨询。',ja:'カラー・サイズ別の在庫はお問い合わせください。'};
  const blocks = options.map(o => {
    const label = String(o.label || '상품').replace(/\s+\d+$/, '');
    const suffix = String(o.label || '').match(/\s+\d+$/)?.[0] || '';
    const title = (labelMap[LANG] || labelMap.ko)[label] || labelMap.en.구성품;
    const colors = (o.colors || []).map(c => localizeKoreanText(c)).filter(Boolean).join(' / ');
    const rows = [[t('color'), colors], [t('size'), o.size]].filter(([, value]) => value).map(([k,v]) => `<tr><th>${k}</th><td>${v}</td></tr>`).join('');
    return rows ? `<div class="wear-table-wrap">${options.length > 1 ? '<p>' + title + suffix + '</p>' : ''}<table class="wear-table"><tbody>${rows}</tbody></table></div>` : '';
  }).join('');
  return blocks ? `<div class="box wear-guide"><b>${headings[LANG] || headings.ko}</b><div class="wear-table-grid">${blocks}</div><p class="common-note">${note[LANG] || note.ko}</p></div>` : '';
}

function tiaraNameSearchCodes(rawSearch) {
  const input = String(rawSearch || '').normalize('NFKC').toLowerCase()
    .replace(/^\s*(?:티아라|tiara)\s*/i, '');
  const codeMatch = input.match(/(?:^|\s)(t\d{3})(?=\s|$)/i);
  const nameInput = codeMatch ? input.replace(codeMatch[0], ' ') : input;
  const lookup = nameInput.replace(/[^0-9a-z가-힣]/g, '');
  if (lookup.length < 2) return null;
  let hash = 2166136261;
  for (let i = 0; i < lookup.length; i++) hash = Math.imul(hash ^ lookup.charCodeAt(i), 16777619) >>> 0;
  const codes = TIARA_NAME_SEARCH_INDEX[hash.toString(36)] || null;
  return codes && codeMatch ? codes.filter(code => code === codeMatch[1].toUpperCase()) : codes;
}

function matchesSearch(p, rawSearch) {
  const search = norm(rawSearch);
  if (!search) return true;
  if (/^(전체|all)$/i.test(rawSearch)) return true;
  if (/^(신상|new|new arrival|NEW ARRIVAL)$/i.test(rawSearch)) return isAugustNewProduct(p) || isNewArrivalProduct(p);
  if (isManualSearchExcluded(p, rawSearch)) return false;
  if (isManualSearchIncluded(p, rawSearch)) return true;
  const tiaraNameCodes = tiaraNameSearchCodes(rawSearch);
  if (tiaraNameCodes && tiaraNameCodes.includes(codeOf(p))) return true;
  if (tiaraNameCodes && (/^\s*(?:티아라|tiara)/i.test(rawSearch) || /(?:^|\s)t\d{3}(?=\s|$)/i.test(rawSearch))) return false;
  if (/^앙크최\s*신상$/i.test(rawSearch)) return isCurrentAnkProduct(p);
  const supplierAlias = {
    '앙크': ['앙크', '앙크최', 'anc', 'ank'],
    '앙크최': ['앙크', '앙크최', 'anc', 'ank'],
    '제시카': ['제시카', 'jes', 'jessica'],
    '티아라': ['티아라', 'tiara'],
    '지니': ['지니', 'gini'],
    '세윤': ['세윤'],
    '펄': ['펄'],
    '희야': ['희야'],
    '햅번': ['햅번'],
    '지나': ['지나'],
    '그레이스': ['그레이스'],
    '실루엣': ['실루엣']
  };
  const aliasKey = Object.keys(supplierAlias).find(key => rawSearch.includes(key));
  if (aliasKey) {
    // 거래처 검색은 상품 설명의 '실루엣' 같은 일반 단어까지 잡히지 않도록 거래처/폴더 영역만 검색합니다.
    const hay = norm(supplierText(p));
    return supplierAlias[aliasKey].some(word => hay.includes(norm(word)));
  }
  if (/^costume$/i.test(rawSearch) || /^코스튬$/i.test(rawSearch)) return isCostume(p);
  if (/^(A라인|에이라인|a라인)$/i.test(rawSearch)) return /A라인|에이라인|a-line|aline|플레어|플레어핏/i.test(productText(p));
  if (/^슬림핏$/i.test(rawSearch)) return !SLIMFIT_EXCLUDED_CODES.has(codeOf(p)) && /슬림핏|슬림|H라인|머메이드|타이트|바디라인|라인감/i.test(productText(p));
  if (/^럭셔리$/i.test(rawSearch)) return isLuxuryCandidate(p);
  const colorMatch = matchesColorSearch(p, rawSearch);
  if (colorMatch !== null) return colorMatch;
  const styleMatch = matchesStyleSearch(p, rawSearch);
  if (styleMatch !== null) return styleMatch;
  if (/^(당일배송|당일발송|same[-_ ]?day)$/i.test(rawSearch)) return isSameDayCandidate(p);
  if (/^77가능$/i.test(rawSearch)) return isSize77Available(p);
  if (/^88가능$/i.test(rawSearch)) return isSize88Available(p);
  if (/77\s*\/\s*88|77\/88/.test(rawSearch)) return isSize77Available(p) || isSize88Available(p);
  if (/^(롱|long|롱드레스|롱원피스|이브닝룩|파티드레스|무대의상|롱투피스)$/i.test(rawSearch)) return isLongDressProduct(p);
  if (/^(미니|미니원피스|mini)$/i.test(rawSearch)) return p.category === 'MINI' || p.length === '미니' || hasTag(p, 'MINI');
  if (/^(미디|미디원피스|midi)$/i.test(rawSearch)) return p.category === 'MIDI' || p.length === '미디' || hasTag(p, 'MIDI');
  if (/^(투피스|two[-_ ]?piece)$/i.test(rawSearch)) return p.category === 'TWO PIECE' || hasTag(p, 'TWO PIECE') || /투피스|세트|two[-_ ]?piece/i.test(productText(p));
  if (/^(스커트|skirt)$/i.test(rawSearch)) return p.category === 'SKIRT' || hasTag(p, 'SKIRT');
  if (/^(블라우스|blouse)$/i.test(rawSearch)) {
    const label = [p.name, p.storeName, p.productName, p.seoName, ...(p.tags || [])].join(' ');
    return p.category === 'BLOUSE'
      || hasTag(p, 'BLOUSE')
      || ((p.category === 'TOP' || hasTag(p, 'TOP')) && /블라우스|blouse/i.test(label));
  }
  const hay = norm([productText(p), sizeBadgeText(p), isFittingAvailable(p) ? '피팅가능' : '', isSameDayCandidate(p) ? '당일배송 당일발송' : ''].join(' '));
  return hay.includes(search);
}
function match(p) {
  const rawSearch = q.value.trim();
  let f = true;
  if (FILTER === 'ALL') f = true;
  else if (FILTER === 'COL_A') f = isJuneFinalNewProduct(p);
  else if (FILTER === 'COL_SEPTEMBER') f = isSeptemberNewProduct(p);
  else if (FILTER === 'COL_AUGUST') f = isAugustNewProduct(p);
  else if (FILTER === 'COL_JULY') f = isJulyNewProduct(p);
  else if (FILTER === 'COL_B') f = p.collection === 'B';
  else if (FILTER === 'COL_C') f = p.collection === 'C';
  else if (FILTER === 'COL_D') f = isMiniDressEditProduct(p);
  else if (FILTER === 'NEW') f = isNewArrivalProduct(p);
  else if (FILTER === 'BEST') f = NICE_PICK_CODES.includes(codeOf(p));
  else if (FILTER === 'COSTUME') f = isCostume(p);
  else if (FILTER === 'ANC_NEW') f = isCurrentAnkProduct(p);
  else if (FILTER === 'TIARA_NEW') f = p.sourceInfo === 'NICE_1216' && p.supplier === '티아라';
  else if (FILTER === 'LUXURY_NEW') f = isLuxuryNew929Product(p);
  else if (STYLE_FILTER_TYPES[FILTER]) f = styleScores(p)[STYLE_FILTER_TYPES[FILTER]] >= STYLE_FILTER_THRESHOLD;
  else if (FILTER === 'MINI') f = p.category === 'MINI' || p.length === '미니' || hasTag(p, 'MINI');
  else if (FILTER === 'MIDI') f = p.category === 'MIDI' || p.length === '미디' || hasTag(p, 'MIDI');
  else if (FILTER === 'TWO_PIECE') f = p.category === 'TWO PIECE' || hasTag(p, 'TWO PIECE');
  else if (FILTER === 'LONG') f = isLongDressProduct(p);
  else if (FILTER === 'SAME_DAY') f = isSameDayVisible(p);
  return f && matchesSearch(p, rawSearch) && visibleToAudience(p);
}
function productKindLabel(p) {
  const text = [
    p.name, p.storeName, p.productName, p.category, p.length, p.folder, p.customerCode,
    ...(Array.isArray(p.tags) ? p.tags : [])
  ].filter(Boolean).join(' ');
  if (/3\s*피스|3PS|세트/i.test(text)) return '세트';
  if (/투피스|TWO\s*PIECE|TPS/i.test(text)) return '투피스';
  if (/자켓|재킷|JK/i.test(text)) return '자켓';
  if (/블라우스|BLOUSE/i.test(text)) return '블라우스';
  if (/스커트|SKIRT/i.test(text)) return '스커트';
  if (isLongDressProduct(p) || /롱원피스|롱드레스/i.test(text)) return '롱';
  if (p.category === 'MIDI' || p.length === '미디' || /미디원피스|미디드레스/i.test(text)) return '미디';
  if (p.category === 'MINI' || p.length === '미니' || /미니원피스|미니드레스/i.test(text)) return '미니';
  return '';
}
function isSetProduct(p) {
  const text = [p.name, p.storeName, p.productName, p.category, p.folder, p.customerCode].filter(Boolean).join(' ');
  return !!p.componentPriceText || /투피스|3\s*피스|세트|TWO\s*PIECE|TPS|3PS/i.test(text);
}
function componentPriceBlock(p) {
  const text = safeText(p.componentPriceText);
  if (!text) return '';
  const clean = text.replace(/^구성별\s*가격\s*[:：]?\s*/i, '').trim();
  if (!clean) return '';
  return `<div class="component-price-box"><b>구성별 가격</b><span>${clean}</span></div>`;
}

function badges(p) {
  const out = [];
  if (isNew(p)) out.push('<span class="badge gold">NEW</span>');
  const kind = productKindLabel(p);
  if (kind) out.push(`<span class="badge kind">${kind}</span>`);
  if (p.steady || hasTag(p, 'STEADY')) out.push('<span class="badge">STEADY</span>');
  if (isBest(p)) out.push('<span class="badge">BEST</span>');
  if (isFittingAvailable(p)) out.push(`<span class="badge light">${t('fittingAvailable')}</span>`);
  if (isSameDayCandidate(p)) out.push(`<span class="badge light">${t('sameDay')}</span>`);
  const sizeBadge = sizeBadgeText(p);
  if (sizeBadge) out.push(`<span class="badge light">${sizeBadge}</span>`);
  if (isLuxuryCandidate(p)) out.push(`<span class="badge light">${t('luxury')}</span>`);
  return out.slice(0, 4).join('');
}
function meta(p) {
  const size = sizeSummary(p);
  return [localizedProductValue(p, 'length'), displayColors(p), size ? 'SIZE ' + size : '', localizedSizeBadge(sizeBadgeText(p))]
    .filter(Boolean)
    .slice(0, 3)
    .map(x => `<span>${localizeKoreanText(cleanText(x))}</span>`)
    .join('');
}
function priceBlock(p) {
  const priceText = money(p.price);
  if (priceText !== t('priceInquiry')) {
    const prefix = isSetProduct(p) ? '<span class="price-prefix">SET</span>' : '';
    return `<div class="price">${prefix}${priceText}</div>`;
  }
  return `<div class="price price-inquiry"><strong>${t('priceInquiry')}</strong><span>${t('priceInquiryNote')}</span></div>`;
}
function productCard(p, compact = false) {
  const image = cardImg(p);
  const cardBadges = badges(p);
  return `<article class="card ${compact ? 'compact' : ''}" data-code="${codeOf(p)}">
    <div class="photo">${image ? `<img loading="lazy" decoding="async" src="${img(image)}" alt="${displayName(p)}">` : `<div class="no-photo"><b>NICE</b><span>${t('noPhoto')}</span></div>`}
      ${cardBadges ? `<div class="photo-badges">${cardBadges}</div>` : ''}
      <button class="card-heart" type="button" aria-label="관심 상품">♡</button>
    </div>
    <div class="info">
      <div class="code">${t('productCode')} ${displayCode(p)}</div>
      <div class="name">${displayName(p)}</div>
      <div class="meta">${meta(p)}</div>
      ${priceBlock(p)}
      ${cardBadges ? `<div class="card-badges">${cardBadges}</div>` : ''}
      <button class="card-similar" type="button" data-code="${codeOf(p)}">${t('similarSearch')}</button>
    </div>
  </article>`;
}
function choose(list, limit) {
  return list.filter(p => mainImg(p)).slice(0, limit);
}
// Homepage only: retain one card per design, preferring the designated general color.
function homeDesignRepresentatives(items) {
  const preferred = new Map();
  for (const p of items) {
    if (p.homeRepresentative === true) preferred.set(designGroupKey(p), p);
  }
  const seen = new Set();
  const result = [];
  for (const p of items) {
    const key = designGroupKey(p);
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(preferred.get(key) || p);
  }
  return result;
}
function sectionBlock(label, desc, items, moreFilter = '', moreText = t('viewAllProducts'), previewLimit = 8) {
  if (!items.length) return '';
  const previewItems = homeDesignRepresentatives(items).slice(0, previewLimit);
  const moreButton = moreFilter ? `<button class="section-more" type="button" data-f="${moreFilter}">${moreText}</button>` : '';
  return `<section class="show-section home-preview-section luxe-section"><div class="section-head"><div><h3>${label}</h3><p>${desc}</p></div></div><div class="rail home-preview-rail">${previewItems.map(p => productCard(p, true)).join('')}</div>${moreButton}</section>`;
}
function imageListFor(p) {
  const isInfoImage = im => {
    const text = [im && im.url, im && im.cut, im && im.source].filter(Boolean).join(' ');
    return /aug_info|제품정보|product[_-]?info|size[_-]?table|wear[_-]?|contact_info|size_contact|wear_contact|실측|사이즈정보/i.test(text);
  };
  const mainRaw = mainImg(p) ? { url: mainImg(p), cut: '대표' } : null;
  const main = mainRaw && !isInfoImage(mainRaw) ? [mainRaw] : [];
  const cuts = Array.isArray(p.cuts) ? p.cuts.filter(im => im && im.url && !isInfoImage(im)) : [];
  const images = Array.isArray(p.images) ? p.images.filter(Boolean).map((url, i) => ({ url, cut: `사진 ${i + 1}` })).filter(im => !isInfoImage(im)) : [];
  const seen = new Set();
  const productCutWords = /product|item|hanger|real|detail|제품|실물|행거|컷/i;
  const ordered = [...main, ...cuts, ...images].sort((a, b) => {
    if (a.cut === '대표') return -1;
    if (b.cut === '대표') return 1;
    return Number(productCutWords.test([a.cut, a.url].join(' '))) - Number(productCutWords.test([b.cut, b.url].join(' ')));
  });
  const result = ordered.filter(im => {
    const key = String(im.url || '').split('?')[0].replace(/\\/g, '/').toLowerCase();
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
  if (codeOf(p) === 'N260035') {
    const target = SILHOUETTE_N260035_MANNEQUIN.toLowerCase();
    const index = result.findIndex(im => String(im.url || '').split('?')[0].replace(/\\/g, '/').toLowerCase() === target);
    if (index >= 0) result.push(result.splice(index, 1)[0]);
  }
  return result;
}
function detailPhotoGuide(images) {
  const labels = LANG === 'ko' ? ['대표 핏', '전신/길이', '상반신 포인트', '소재/디테일'] : LANG === 'en' ? ['Main fit', 'Full length', 'Upper detail', 'Fabric detail'] : LANG === 'zh' ? ['主版型', '全身长度', '上身重点', '面料细节'] : ['メインフィット', '全身丈', '上半身ポイント', '素材ディテール'];
  const steps = labels.slice(0, Math.min(labels.length, Math.max(images.length, 1)));
  return `<div class="photo-guide">${steps.map((label, i) => `<span>${i + 1}. ${label}</span>`).join('')}</div>`;
}
function showroomRulesBlock() {
  const rules = [
    [t('photoRuleMain'), t('photoRuleMainCopy')],
    [t('photoRuleDetail'), t('photoRuleDetailCopy')],
    [t('photoRuleContact'), t('photoRuleContactCopy')]
  ];
  return `<section class="rules-panel" aria-label="${t('photoRuleTitle')}">
    <div>
      <p class="rules-kicker">${t('photoRuleKicker')}</p>
      <h3>${t('photoRuleTitle')}</h3>
    </div>
    <div class="rules-grid">${rules.map(([title, copy]) => `<article><b>${title}</b><p>${copy}</p></article>`).join('')}</div>
  </section>`;
}
function styleProfile(p) {
  const text = productText(p);
  return [
    p.category === 'MINI' || p.length === '미니' || hasTag(p, 'MINI') ? '미니' : '',
    p.category === 'MIDI' || p.length === '미디' || hasTag(p, 'MIDI') ? '미디' : '',
    p.category === 'LONG' || p.length === '롱' || hasTag(p, 'LONG') ? '롱' : '',
    p.category === 'TWO PIECE' || hasTag(p, 'TWO PIECE') ? '투피스' : '',
    /A라인|에이라인|a-line|aline/i.test(text) ? 'A라인' : '',
    /슬림핏|슬림|H라인|머메이드|바디라인|라인감/i.test(text) ? '슬림핏' : '',
    isLuxuryCandidate(p) ? '럭셔리' : '',
    isCostume(p) ? 'Costume' : '',
    sizeBadgeText(p)
  ].filter(Boolean);
}
function unique(list) {
  return [...new Set(list.filter(Boolean).map(x => String(x).trim()).filter(Boolean))];
}
function colorGroup(value) {
  const text = norm(value);
  if (!text) return '';
  const groups = [
    ['black', ['블랙', '검정', 'black']],
    ['white', ['화이트', '아이보리', '크림', '백색', 'white', 'ivory', 'cream']],
    ['beige', ['베이지', '누드', '샴페인', 'beige', 'nude', 'champagne']],
    ['pink', ['핑크', '로즈', '코랄', 'pink', 'rose', 'coral']],
    ['red', ['레드', '버건디', '와인', 'red', 'burgundy', 'wine']],
    ['blue', ['블루', '네이비', '소라', 'blue', 'navy']],
    ['green', ['그린', '카키', '민트', 'green', 'khaki', 'mint']],
    ['gray', ['그레이', '실버', 'gray', 'grey', 'silver']]
  ];
  const found = groups.find(([, words]) => words.some(word => text.includes(word)));
  return found ? found[0] : text;
}
function fieldTokens(p) {
  const styleTags = Array.isArray(p.styleTags) ? p.styleTags : [];
  const sceneTags = Array.isArray(p.sceneTags) ? p.sceneTags : [];
  const source = [
    p.name, p.productName, p.storeName, p.color, p.category, p.length, p.fit, p.fabric,
    ...tags(p), ...styleTags, ...sceneTags
  ].join(' ');
  return unique(source
    .replace(/[()[\],/·|+]/g, ' ')
    .split(/\s+/)
    .map(x => cleanText(x))
    .filter(x => x.length > 1 && !/상품|드레스|원피스|가능|문의|NICE/i.test(x))
  );
}
function overlapCount(a, b) {
  const right = new Set(b);
  return a.filter(x => right.has(x)).length;
}
function similarScore(source, candidate) {
  const sourceProfile = styleProfile(source);
  const candidateProfile = styleProfile(candidate);
  const sourceTokens = fieldTokens(source);
  const candidateTokens = fieldTokens(candidate);
  let score = 0;
  sourceProfile.forEach(tag => {
    if (candidateProfile.includes(tag)) score += tag === 'A라인' || tag === '슬림핏' || tag === '미디' ? 140 : 90;
  });
  if (source.category && source.category === candidate.category) score += 110;
  if (source.length && source.length === candidate.length) score += 95;
  if (source.fit && candidate.fit && source.fit === candidate.fit) score += 55;
  if (source.collection && source.collection === candidate.collection) score += 35;
  if (source.color && candidate.color && source.color === candidate.color) score += 60;
  else if (colorGroup(source.color) && colorGroup(source.color) === colorGroup(candidate.color)) score += 32;
  score += overlapCount(tags(source), tags(candidate)) * 26;
  score += overlapCount(Array.isArray(source.styleTags) ? source.styleTags : [], Array.isArray(candidate.styleTags) ? candidate.styleTags : []) * 34;
  score += overlapCount(Array.isArray(source.sceneTags) ? source.sceneTags : [], Array.isArray(candidate.sceneTags) ? candidate.sceneTags : []) * 42;
  score += Math.min(overlapCount(sourceTokens, candidateTokens), 5) * 18;
  if (isBest(candidate)) score += 8;
  if (isNew(candidate)) score += 5;
  if (!mainImg(candidate)) score -= 80;
  return score;
}
function similarItemsFor(source, limit = 12) {
  const ranked = PRODUCTS
    .filter(p => visibleToAudience(p) && codeOf(p) !== codeOf(source) && mainImg(p))
    .map(p => ({ p, score: similarScore(source, p) }))
    .filter(x => x.score > 0)
    .sort((a, b) => b.score - a.score || rankProduct(b.p) - rankProduct(a.p));
  const strong = ranked.filter(x => x.score >= 45);
  const fallback = ranked.filter(x => x.score < 45);
  return [...strong, ...fallback]
    .slice(0, limit)
    .map(x => x.p);
}
function similarShelfBlock() {
  const source = PRODUCTS.find(p => codeOf(p) === SIMILAR_CODE);
  if (!source) return '';
  const items = similarItemsFor(source);
  if (!items.length) return '';
  const profile = styleProfile(source).slice(0, 4).join(' · ');
  return `<section class="similar-shelf" aria-live="polite">
    <div class="section-head similar-head">
      <div>
        <h3>${t('similarTitle')}</h3>
        <p>${t('similarDesc', { name: displayName(source), profile: profile ? profile + ' ' : '' })}</p>
      </div>
      <button class="similar-close" type="button" aria-label="${t('close')}">${t('close')}</button>
    </div>
    <div class="rail">${items.map(p => productCard(p, true)).join('')}</div>
  </section>`;
}
function collectionBlock() {
  return `<section class="collection-grid">
    ${COLLECTIONS.map(localizedCollection).map(c => `<article class="collection-card" data-f="${c.filter}"><div class="collection-count">${cCount(c.key)} ${t('item')}</div><div class="collection-title">${c.title}</div><div class="collection-name">${c.name}</div><p>${c.desc}</p><span class="collection-action">${t('viewProduct')}</span></article>`).join('')}
  </section>`;
}
function instaIcon() {
  return `<span class="insta-logo" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" stroke="currentColor" stroke-width="2"></rect>
      <circle cx="12" cy="12" r="4" stroke="currentColor" stroke-width="2"></circle>
      <circle cx="17.4" cy="6.6" r="1.2" fill="currentColor"></circle>
    </svg>
  </span>`;
}
function communityBlock() {
  return `<section class="community-panel" aria-label="NICE community">
    <div>
      <h2 class="community-title">NICE COMMUNITY</h2>
      <p class="community-copy">${t('communityCopy')}</p>
      <p class="community-guide">${t('communityGuide')}</p>
    </div>
    <div class="community-links">
      <a class="community-link kakao community-brand" href="${KAKAO_URL}" target="_blank" rel="noopener noreferrer" data-external="kakao"><span class="kakao-logo">TALK</span><span>${t('kakaoAsk')}</span></a>
      <a class="community-link insta community-brand" href="${INSTA_URL}" target="_blank" rel="noopener noreferrer" data-external="instagram">${instaIcon()}<span>Instagram</span></a>
      <a class="community-link naver community-brand" href="${BLOG_URL}" target="_blank" rel="noopener"><span class="naver-logo">N</span><span>Naver Blog</span></a>
      <a class="community-link smartstore community-brand" href="${SMARTSTORE_URL}" target="_blank" rel="noopener noreferrer" data-external="smartstore"><span class="naver-logo">N</span><span>${t('smartstoreGo')}</span></a>
    </div>
  </section>`;
}
function dmGuideBlock() {
  return `<section class="dm-guide compact" aria-label="${t('productAsk')}">
    <strong>${t('dmGuideTitle')}</strong>
    <span>${t('dmGuideLine')}</span>
  </section>`;
}

function smartStoreItems(visible) {
  const visibleMap = new Map(visible.map(p => [codeOf(p), p]));
  const pinned = SMARTSTORE_PINNED_CODES.map(code => visibleMap.get(code)).filter(Boolean);
  return uniqueByDesignGroup(pinned).slice(0, 24);
}

const SHOWROOM_HERO_SUPPLIERS = ['펄', '지나', '임마누엘', '티아라', '실루엣', '제시카', '앙크최', '지니', '세윤', '희야', '그레이스', '써니', '예스', '햅번'];
const SHOWROOM_HERO_PREFERRED_CODES = {
  '펄': 'T641',
  '지나': 'T647',
  '임마누엘': 'T634',
  '티아라': 'T669',
  '실루엣': 'S92902W',
  '제시카': 'JES-502',
  '세윤': 'T638',
  '희야': 'T653',
  '그레이스': 'T607',
  '써니': 'T612',
  '예스': 'T610',
  '햅번': 'T613'
};

function showroomSupplierName(p) {
  const code = codeOf(p);
  if (/^JES-/i.test(code)) return '제시카';
  if (/^ANC-/i.test(code)) return '앙크최';
  const fields = [p.supplier, p.vendor, p.brand, p.origin, p.folder, p.zipFolder]
    .filter(Boolean)
    .map(value => String(value).trim());
  const known = SHOWROOM_HERO_SUPPLIERS.find(supplier => fields.some(value => value.includes(supplier)));
  return known || fields[0] || '';
}

function showroomHeroItems(visible) {
  const visibleMap = new Map(visible.map(p => [codeOf(p), p]));
  return SHOWROOM_HERO_SUPPLIERS.map(supplier => {
    const preferred = visibleMap.get(SHOWROOM_HERO_PREFERRED_CODES[supplier]);
    if (preferred && showroomSupplierName(preferred) === supplier && mainImg(preferred)) return preferred;
    return sortProducts(visible.filter(p => showroomSupplierName(p) === supplier && mainImg(p)))[0];
  }).filter(Boolean);
}

function showroomHeroBlock(items) {
  const p = items[0];
  if (!p) return '';
  const image = mainImg(p) || cardImg(p);
  const copy = LANG === 'ko'
    ? { eyebrow: 'NICE COLLECTION · CURATED SHOWROOM', title: '<em>NICE</em><br>SIGNATURE EDIT', statement: '가장 빛나는 순간을 위한 셀렉션', sub: '무대와 방송, 특별한 밤을 위해 고른 실루엣을 만나보세요.', detail: '상품 자세히 보기', ask: '피팅 상담' }
    : { eyebrow: 'NICE COLLECTION · CURATED SHOWROOM', title: '<em>NICE</em><br>SIGNATURE EDIT', statement: 'A selection for your brightest moments', sub: 'Discover silhouettes curated for the stage, screen and special nights.', detail: 'View product', ask: 'Fitting help' };
  return `<section class="showroom-hero" aria-label="NICE COLLECTION 대표 상품" data-count="${items.length}">
    <div class="showroom-hero-copy">
      <span class="showroom-hero-eyebrow">${copy.eyebrow}</span>
      <h1>${copy.title}</h1>
      <h2>${copy.statement}</h2>
      <p>${copy.sub}</p>
      <div class="showroom-hero-feature" aria-live="polite">
        <span id="showroomHeroCode">${showroomSupplierName(p)} · ${displayCode(p)}</span>
        <strong id="showroomHeroName">${displayName(p)}</strong>
        <b id="showroomHeroPrice">${money(p.price)}</b>
      </div>
      <div class="showroom-hero-actions">
        <button class="showroom-hero-detail" type="button" data-code="${codeOf(p)}">${copy.detail}<span aria-hidden="true">›</span></button>
        <a href="${KAKAO_URL}" target="_blank" rel="noopener noreferrer">${copy.ask}</a>
      </div>
      <div class="showroom-hero-dots" aria-label="거래처별 대표 상품 선택">${items.map((item, i) => `<button type="button" class="${i === 0 ? 'on' : ''}" data-hero-index="${i}" aria-label="${showroomSupplierName(item)} 대표 상품"></button>`).join('')}</div>
    </div>
    <button class="showroom-hero-product" type="button" data-code="${codeOf(p)}" aria-label="${displayName(p)} 상세보기">
      ${image ? `<img id="showroomHeroImage" loading="eager" decoding="async" src="${img(image)}" alt="${displayName(p)}">` : ''}
      <span id="showroomHeroCaption"><b>${displayCode(p)}</b>${displayName(p)}</span>
    </button>
  </section>`;
}

function initShowroomHero(items) {
  clearInterval(showroomHeroTimer);
  showroomHeroTimer = 0;
  const root = $('.showroom-hero');
  if (!root || items.length < 1) return;
  const imageEl = $('#showroomHeroImage', root);
  const productButton = $('.showroom-hero-product', root);
  const detailButton = $('.showroom-hero-detail', root);
  const codeEl = $('#showroomHeroCode', root);
  const nameEl = $('#showroomHeroName', root);
  const priceEl = $('#showroomHeroPrice', root);
  const captionEl = $('#showroomHeroCaption', root);
  const dots = $$('.showroom-hero-dots button', root);
  let index = 0;
  const show = nextIndex => {
    index = (nextIndex + items.length) % items.length;
    const p = items[index];
    const image = mainImg(p) || cardImg(p);
    root.classList.remove('hero-changing');
    void root.offsetWidth;
    root.classList.add('hero-changing');
    if (imageEl && image) {
      imageEl.src = img(image);
      imageEl.alt = displayName(p);
    }
    [productButton, detailButton].forEach(el => {
      if (!el) return;
      el.dataset.code = codeOf(p);
    });
    productButton.setAttribute('aria-label', `${displayName(p)} 상세보기`);
    codeEl.textContent = `${showroomSupplierName(p)} · ${displayCode(p)}`;
    nameEl.textContent = displayName(p);
    priceEl.textContent = money(p.price);
    captionEl.innerHTML = `<b>${displayCode(p)}</b>${displayName(p)}`;
    dots.forEach((dot, i) => dot.classList.toggle('on', i === index));
  };
  const start = () => {
    clearInterval(showroomHeroTimer);
    if (items.length > 1) {
      showroomHeroTimer = setInterval(() => show(index + 1), 4800);
    }
  };
  [productButton, detailButton].forEach(el => el.onclick = () => openDetail(el.dataset.code));
  dots.forEach(dot => dot.onclick = () => { show(Number(dot.dataset.heroIndex)); start(); });
  start();
}

function showroomCategoryNav() {
  const items = [
    { filter: 'BEST', label: "NICE'S PICK" },
    { filter: 'COSTUME', label: 'COSTUME' },
    { filter: 'ANC_NEW', label: '앙크 NEW' },
    { filter: 'LUXURY_NEW', label: 'LUXURY NEW' },
    { filter: 'TIARA_NEW', label: 'TIARA NEW' },
    { filter: 'NEW', label: 'NEW ARRIVAL' },
    { filter: 'ALL', query: '77/88가능', label: '77·88' }
  ];
  return `<nav class="showroom-category-nav" aria-label="추천 카테고리">
    ${items.map((item, index) => `<button type="button" class="section-more ${index === 0 ? 'is-active' : ''}" data-f="${item.filter}" ${item.query ? `data-q="${item.query}"` : ''}>${item.label}</button>`).join('')}
  </nav>`;
}

function showroomPickGrid(items) {
  if (!items.length) return '';
  return `<section class="showroom-pick-section">
    <div class="section-head showroom-pick-head"><div><span>CURATED FOR YOU</span><h3>NICE'S PICK</h3><p>NICE가 핏과 디자인, 활용도를 고려해 엄선한 스타일입니다.</p></div></div>
    <div class="showroom-pick-grid">${items.slice(0, 12).map(p => productCard(p, true)).join('')}</div>
    <button class="section-more showroom-view-all showroom-pick-more" type="button" data-f="BEST" aria-label="NICE'S PICK 전체보기">NICE'S PICK 더보기 <span aria-hidden="true">›</span></button>
  </section>`;
}

function renderHome() {
  document.body.classList.add('luxe-home-active');
  const visible = PRODUCTS.filter(visibleToAudience);
  const editorItems = editorSelectItems(visible);
  const editorPreview = editorItems.slice(0, NICE_PICK_PREVIEW_LIMIT);
  const editorCodes = new Set(editorItems.map(codeOf));
  const fresh = newArrivalItems(visible, editorCodes);
  // Homepage only: seven current ANC arrivals and three Jessica winter arrivals.
  const homeAnc = visible.filter(p => p.sourceInfo === 'ANC_26FW4').sort((a,b) => codeOf(b).localeCompare(codeOf(a), 'en', {numeric:true})).slice(0,7);
  const homeJessica = sortJessicaWinter(visible.filter(p => p.sourceInfo === 'JESSICA_WINTER_2026')).slice(0,3);
  const homeMix = [homeAnc[0], homeAnc[1], homeJessica[0], homeAnc[2], homeAnc[3], homeJessica[1], homeAnc[4], homeAnc[5], homeJessica[2], homeAnc[6]].filter(Boolean);
  const homeMixCodes = new Set(homeMix.map(codeOf));
  const homeFresh = [...homeMix, ...fresh.filter(p => !homeMixCodes.has(codeOf(p)))];
  const luxuryExisting = sortProducts(visible.filter(p => p.sourceInfo === 'NEW ITEM 929' || p.collectionName === '9월 29일 신상' || hasTag(p, '9월29일신상'))).slice(0, 8);
  const luxurySelectedSilhouette = SILHOUETTE_HOME_LUXURY_CODES
    .map(code => visible.find(p => codeOf(p) === code))
    .filter(Boolean);
  const luxury1012 = SILHOUETTE_1012_LUXURY_CODES.map(code => visible.find(p => codeOf(p) === code)).filter(Boolean);
  // Keep familiar products first on the home preview; show one color per new design.
  // P and V are provisional representative choices until the photo colors are confirmed.
  const luxury1012Representatives = ['S1012001P', 'S1012002V'].map(code => luxury1012.find(p => codeOf(p) === code)).filter(Boolean);
  const decemberNew = sortNewBySupplierAndCode(visible.filter(p => p.sourceInfo === 'NICE_1216'));
  const luxuryDecember = decemberNew.filter(p => p.supplier !== '티아라');
  const jessicaWinter = sortJessicaWinter(visible.filter(p => p.sourceInfo === 'JESSICA_WINTER_2026'));
  const luxuryOct18 = sortProducts(visible.filter(p => p.sourceInfo === 'NICE_1018' && p.supplier !== '티아라')).slice(0, 12);
  const luxuryNew = luxuryDecember;
  const tiaraHomeCodes = ['T223', 'T225', 'T229', 'T233', 'T267', 'T280', 'T208', 'T214', 'T190', 'T211', 'T183', 'T206'];
  const visibleMap = new Map(visible.map(p => [codeOf(p), p]));
  const tiaraHome = decemberNew.filter(p => p.supplier === '티아라');
  const gallery = homeDesignRepresentatives(sortProducts(visible)).slice(0, 16);
  const heroProducts = showroomHeroItems(visible);
  if (!heroProducts.length) heroProducts.push(...[...editorPreview, ...fresh, ...gallery].filter(p => mainImg(p)).slice(0, 6));
  title.textContent = '';
  count.textContent = '';
  intro.textContent = '';
  grid.className = 'home luxe-home';
  const homeText = {
    ko: {
      luxuryNewDesc: '최근 업데이트한 고급 신상을 확인해보세요.',
      luxuryNewMore: 'LUXURY NEW 전체보기',
      newDesc: '최근 입고된 대표 스타일입니다.',
      tiaraDesc: '티아라의 화려하고 여성스러운 최신 스타일을 만나보세요.',
      tiaraMore: 'TIARA NEW 전체보기',
      pickDesc: '핏이 좋고 누구나 소화하기 좋은 NICE 추천 스타일입니다.',
      allDesc: '전체 상품을 확인할 수 있습니다.',
      newMore: 'NEW ARRIVAL 더 보기',
      pickMore: "NICE'S PICK 보기",
      allMore: '전체보기'
    },
    en: {
      luxuryNewDesc: 'Explore the latest premium arrivals.',
      luxuryNewMore: 'View Luxury New',
      newDesc: 'Selected new arrivals from NICE.',
      tiaraDesc: 'Discover the latest glamorous Tiara styles.',
      tiaraMore: 'View TIARA NEW',
      pickDesc: 'Styles recommended by NICE.',
      allDesc: 'Browse the full collection.',
      newMore: 'View NEW ARRIVAL',
      pickMore: "View NICE'S PICK",
      allMore: 'View All'
    },
    zh: {
      luxuryNewDesc: '查看最新高级新款。',
      luxuryNewMore: '查看高级新款',
      newDesc: 'NICE精选新款。',
      tiaraDesc: '查看Tiara最新华丽女装。',
      tiaraMore: '查看TIARA NEW',
      pickDesc: 'NICE推荐款式。',
      allDesc: '查看全部商品。',
      newMore: '查看NEW ARRIVAL',
      pickMore: '查看推荐款',
      allMore: '查看全部'
    },
    ja: {
      luxuryNewDesc: '最新のプレミアム新作をご覧ください。',
      luxuryNewMore: 'ラグジュアリー新作を見る',
      newDesc: 'NICEが選んだ新作スタイルです。',
      tiaraDesc: 'Tiaraの華やかな最新スタイルをご覧ください。',
      tiaraMore: 'TIARA NEWを見る',
      pickDesc: 'NICEおすすめのスタイルです。',
      allDesc: '全商品をご覧いただけます。',
      newMore: 'NEW ARRIVALを見る',
      pickMore: 'おすすめを見る',
      allMore: '全商品を見る'
    }
  }[LANG] || {};
  grid.innerHTML = `
    ${SIMILAR_CODE ? similarShelfBlock() : ''}
    ${showroomHeroBlock(heroProducts)}
    ${showroomCategoryNav()}
    ${showroomPickGrid(editorItems)}
    ${sectionBlock('LUXURY NEW', homeText.luxuryNewDesc, luxuryNew, 'LUXURY_NEW', homeText.luxuryNewMore, 13)}
    ${sectionBlock('NEW ARRIVAL', homeText.newDesc, homeFresh, 'NEW', homeText.newMore, 10)}
    ${sectionBlock('TIARA NEW', homeText.tiaraDesc, tiaraHome, 'TIARA_NEW', homeText.tiaraMore)}
    ${sectionBlock('ALL PRODUCTS', homeText.allDesc, gallery, 'ALL', homeText.allMore)}
    ${styleFinderBlock()}
    ${communityBlock()}`;
  $$('[data-external]').forEach(a => a.onclick = e => {
    const href = a.getAttribute('href');
    if (!href || href === '#') return;
    const channel = a.dataset.external || 'external';
    trackShowroomEvent(channel === 'smartstore' ? 'smartstore_click' : 'outbound_click', {
      link_url: href,
      link_domain: (() => {
        try { return new URL(href, window.location.href).hostname; }
        catch (_) { return ''; }
      })(),
      outbound_channel: channel,
      item_id: currentProduct ? codeOf(currentProduct) : '',
      item_name: currentProduct ? displayName(currentProduct) : ''
    });
    const opened = window.open(href, '_blank');
    if (opened) e.preventDefault();
  });
  $$('.section-more').forEach(el => el.onclick = () => applyView(el.dataset.f, { search: el.dataset.q || '', push: true, scroll: true }));
  initShowroomHero(heroProducts);
  bindCards();
  bindVipControls();
}
function render() {
  const homeReturn = document.getElementById('showroomHomeReturn');
  if (homeReturn) {
    const isHome = FILTER === 'HOME' && !q.value.trim();
    homeReturn.hidden = isHome;
    const labels = { ko: '홈으로 돌아가기', en: 'Back to Home', zh: '返回首页', ja: 'ホームに戻る' };
    const label = labels[LANG] || labels.ko;
    homeReturn.setAttribute('aria-label', label);
    const span = homeReturn.querySelector('span');
    if (span) span.textContent = label;
  }
  if (FILTER !== 'HOME' || q.value.trim()) {
    clearInterval(showroomHeroTimer);
    showroomHeroTimer = 0;
  }
  document.body.classList.remove('luxe-home-active');
  title.textContent = sectionName();
  intro.textContent = sectionIntro();
  if (FILTER === 'HOME' && !q.value.trim()) return renderHome();
  grid.className = 'grid';
  const searchActive = !!q.value.trim();
  const visible = PRODUCTS.filter(visibleToAudience);
  let list;
  if (!searchActive && FILTER === 'BEST') {
    list = editorSelectItems(visible);
  } else if (!searchActive && FILTER === 'NEW') {
    const editorCodes = new Set(editorSelectItems(visible).map(codeOf));
    list = newArrivalItems(visible, editorCodes);
  } else {
    list = sortProducts(PRODUCTS.filter(match));
    if (STYLE_FILTER_TYPES[FILTER]) {
      const type = STYLE_FILTER_TYPES[FILTER];
      list.sort((a, b) => styleScores(b)[type] - styleScores(a)[type] || rankProduct(b) - rankProduct(a));
    }
    if (!searchActive && FILTER === 'LUXURY_NEW') {
      list = sortNewBySupplierAndCode(list);
    } else if (!searchActive && FILTER === 'TIARA_NEW') {
      list = sortNewBySupplierAndCode(list);
    } else if (FILTER === 'ANC_NEW') {
      list = [...list.filter(p => p.sourceInfo === 'ANC_26FW4').sort((a,b) => codeOf(b).localeCompare(codeOf(a), 'en', {numeric:true})), ...list.filter(p => p.sourceInfo !== 'ANC_26FW4')];
    }
  }
  const styleMode = !!STYLE_FILTER_TYPES[FILTER];
  const visibleList = styleMode ? list.slice(0, STYLE_VISIBLE_COUNT) : list;
  count.textContent = styleMode ? `${visibleList.length} / ${list.length} ${t('item')}` : `${list.length} ${t('item')}`;
  if (!list.length) {
    grid.innerHTML = `${dmGuideBlock()}<div class="empty">${t('empty')}</div>`;
    return;
  }
  const moreStyle = styleMode && list.length > STYLE_VISIBLE_COUNT
    ? `<div class="style-load-more-wrap"><button type="button" class="style-load-more">더 많은 상품 보기 (${list.length - STYLE_VISIBLE_COUNT}개 남음)</button></div>` : '';
  grid.innerHTML = `${dmGuideBlock()}${visibleList.map(p => productCard(p)).join('')}${moreStyle}${similarShelfBlock()}`;
  if (moreStyle) {
    const more = grid.querySelector('.style-load-more');
    if (more) more.onclick = () => { STYLE_VISIBLE_COUNT += STYLE_PAGE_SIZE; render(); };
  }
  bindCards();
}
function points(p) {
  const localPoints = localizedProductArray(p, 'points');
  if (localPoints.length) return localPoints.map(x => cleanText(x)).slice(0, 4);
  const text = cleanText(localizedProductValue(p, 'desc') || localizedProductValue(p, 'description') || localizedProductValue(p, 'mainCopy') || '');
  const parts = text.replaceAll(' / ', '. ').split(/(?<=\.)\s+/).map(x => x.trim()).filter(Boolean);
  const picked = parts.filter(x => !/재고|촬영 환경|방문 전|DM 문의|온라인 쇼룸용/.test(x)).slice(0, 3);
  return picked.length ? picked : ['매장 피팅과 사이즈 확인 후 구매 가능합니다.', '카카오톡으로 재고와 가격을 빠르게 안내드립니다.'];
}
function editorNote(p) {
  return cleanText(localizedProductValue(p, 'editorsNote') || localizedProductValue(p, 'desc') || localizedProductValue(p, 'description') || localizedProductValue(p, 'mainCopy') || 'NICE PICK');
}
function contactText(p, mode = 'product') {
  const prefix = t('contactPrefix');
  return `${prefix}\n${t('productCode')}: ${displayCode(p)}\n${displayName(p)}\n${t('contactStockSizePrice')}`;
}
function copyContact(p, mode) {
  const text = contactText(p, mode);
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).catch(() => fallbackCopy(text));
  } else {
    fallbackCopy(text);
  }
}
function fallbackCopy(text) {
  const area = document.createElement('textarea');
  area.value = text;
  area.setAttribute('readonly', '');
  area.style.position = 'fixed';
  area.style.left = '-9999px';
  document.body.appendChild(area);
  area.select();
  try {
    document.execCommand('copy');
  } catch (err) {
    // Link navigation still works if browser copy is unavailable.
  }
  area.remove();
}
function contactProduct(p, mode = 'product') {
  copyContact(p, mode);
  window.open(KAKAO_URL, '_blank', 'noopener');
}
function coordinatedBlock(p) {
  const links = Array.isArray(p.coordinatedWith) ? p.coordinatedWith : [];
  const rows = links
    .map(item => {
      const target = PRODUCTS.find(x => codeOf(x) === item.code);
      if (!target || !visibleToAudience(target)) return '';
      const label = cleanText(item.label || t('coordinatedLook'));
      const name = cleanText(item.name || displayName(target));
      const image = mainImg(target) || cardImg(target);
      return '<button class="coord-link" type="button" data-code="' + codeOf(target) + '">' +
        (image ? '<img class="coord-thumb" loading="lazy" decoding="async" src="' + img(image) + '" alt="' + name + '">' : '') +
        '<span class="coord-copy"><em>' + label + '</em><b>' + name + '</b></span>' +
        '<strong>' + t('viewProduct') + '</strong>' +
      '</button>';
    })
    .filter(Boolean);
  if (!rows.length) return '';
  return '<div class="box coord-box"><div class="coord-title">' + t('coordinatedLook') + '</div>' + rows.join('') + '</div>';
}
function optionColorValue(name) {
  const text = String(name || '').toLowerCase();
  const map = [
    ['아이보리', '#fff6e6'], ['화이트', '#ffffff'], ['크림베이지', '#f3e4cc'], ['베이지', '#d6b98c'],
    ['블랙', '#111111'], ['네이비', '#102044'], ['블루', '#4f8fd8'], ['스카이블루', '#9fd1f5'], ['소라', '#a9d8f7'],
    ['핑크베이지', '#e8b9ad'], ['연핑크', '#f7cddd'], ['핑크', '#f4a7bf'], ['로즈', '#d85b79'], ['레드', '#d82632'], ['와인', '#7b1f35'],
    ['민트', '#a8e0cf'], ['세이지', '#a8bfa3'], ['그린', '#257a4a'], ['라임', '#cce85a'],
    ['옐로우', '#f3d34a'], ['엘로우', '#f3d34a'], ['오렌지', '#f28a3a'], ['브라운', '#7a4f32'],
    ['라벤더', '#c7b4e8'], ['연보라', '#c9b6ee'], ['보라', '#8f60c7'], ['그레이', '#9ca3af'], ['실버', '#cfd4dc']
  ];
  const hits = [];
  map.forEach(([key, value]) => {
    if (text.includes(key.toLowerCase()) && !hits.includes(value)) hits.push(value);
  });
  if (!hits.length) return '#fce7f3';
  if (hits.length === 1) return hits[0];
  const step = 100 / hits.length;
  return 'linear-gradient(135deg, ' + hits.map((color, i) => `${color} ${Math.round(i * step)}%, ${color} ${Math.round((i + 1) * step)}%`).join(', ') + ')';
}
function colorOptionStyle(label) {
  const swatch = optionColorValue(label);
  return `style="--option-color:${swatch};"`;
}
function colorOptionsBlock(p) {
  if (!p.designGroupId) return '';
  const variants = PRODUCTS
    .filter(item => item.designGroupId && item.designGroupId === p.designGroupId && visibleToAudience(item))
    .sort((a, b) => codeOf(a).localeCompare(codeOf(b), 'ko'));
  if (variants.length < 2) return '';
  const buttons = variants.map(item => {
    const selected = codeOf(item) === codeOf(p);
    const label = cleanText(localizedProductValue(item, 'variantColor') || localizedProductValue(item, 'color') || displayName(item));
    return `<button class="color-option ${selected ? 'on' : ''}" type="button" data-code="${codeOf(item)}" aria-pressed="${selected}" ${colorOptionStyle(label)}><span class="color-swatch" aria-hidden="true"></span><span>${label}</span></button>`;
  }).join('');
  return `<div class="box color-options-box"><b>${t('sameDesignColors')}</b><div class="color-options">${buttons}</div></div>`;
}
function showSimilar(p) {
  SIMILAR_CODE = codeOf(p);
  render();
  requestAnimationFrame(() => {
    const shelf = $('.similar-shelf');
    if (shelf) shelf.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}
function closeDetail(fromHistory = false) {
  if (!modal.classList.contains('open')) return;
  trackDetailDwell();
  modal.classList.remove('open');
  document.body.classList.remove('detail-open');
  if (modalHistoryOpen && !fromHistory) {
    modalHistoryOpen = false;
    history.back();
  } else if (fromHistory) {
    modalHistoryOpen = false;
  }
}
function openModalHistory(code) {
  if (!modalHistoryOpen) {
    history.pushState({ niceModal: true, code }, '', `#${code}`);
    modalHistoryOpen = true;
  } else {
    history.replaceState({ niceModal: true, code }, '', `#${code}`);
  }
}

function setDetailImage(index) {
  if (!currentImages.length) return;
  currentImageIndex = (index + currentImages.length) % currentImages.length;
  const next = currentImages[currentImageIndex];
  const main = $('#mainImage', detail);
  if (main && next) {
    const nextSrc = img(next.url);
    main.src = nextSrc;
    main.dataset.full = nextSrc;
    main.dataset.index = String(currentImageIndex);
    main.alt = `${displayName(currentProduct || {})} ${currentImageIndex + 1}`.trim();
  }
  $$('.thumb', detail).forEach((x, j) => {
    const on = currentImageIndex === j;
    x.classList.toggle('on', on);
    x.setAttribute('aria-current', on ? 'true' : 'false');
    if (on && typeof x.scrollIntoView === 'function') {
      x.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  });
  const counter = $('.image-counter', detail);
  if (counter) counter.textContent = `${currentImageIndex + 1} / ${currentImages.length}`;
}
function moveDetailImage(delta) {
  setDetailImage(currentImageIndex + delta);
}

function bindDetailSwipe() {
  const main = $('.detail-main', detail);
  if (!main || main.dataset.swipeBound === '1') return;
  main.dataset.swipeBound = '1';
  let startX = 0;
  let startY = 0;
  main.addEventListener('pointerdown', e => {
    startX = e.clientX;
    startY = e.clientY;
  }, { passive: true });
  main.addEventListener('pointerup', e => {
    if (!startX) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;
    startX = 0;
    startY = 0;
    if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      moveDetailImage(dx < 0 ? 1 : -1);
    }
  }, { passive: true });
}


function openImageZoom(src, alt) {
  if (!src) return;
  let zoom = document.getElementById('imageZoomModal');
  if (!zoom) {
    zoom = document.createElement('div');
    zoom.id = 'imageZoomModal';
    zoom.className = 'image-zoom-modal';
    zoom.innerHTML = `<button class="image-zoom-close" type="button" aria-label="${t('close')}">×</button><img class="image-zoom-img" alt="">`;
    document.body.appendChild(zoom);
    zoom.addEventListener('click', e => {
      if (e.target === zoom || e.target.classList.contains('image-zoom-close')) {
        closeImageZoom();
      }
    });
  }
  const im = zoom.querySelector('.image-zoom-img');
  im.src = src;
  im.alt = alt || '';
  zoom.classList.add('open');
  document.body.classList.add('zoom-open');
}

function currentDetailImageSrc() {
  const fromList = currentImages && currentImages[currentImageIndex] && currentImages[currentImageIndex].url;
  if (fromList) return img(fromList);
  const main = $('#mainImage', detail);
  return main ? (main.dataset.full || main.currentSrc || main.src) : '';
}

function openCurrentDetailImage() {
  const main = $('#mainImage', detail);
  const src = currentDetailImageSrc();
  const alt = main ? main.alt : displayName(currentProduct || {});
  openImageZoom(src, alt);
}


function closeImageZoom() {
  const zoom = document.getElementById('imageZoomModal');
  if (zoom) zoom.classList.remove('open');
  document.body.classList.remove('zoom-open');
}

if (!window.__niceImageZoomEscBound) {
  window.__niceImageZoomEscBound = true;
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeImageZoom();
  });
}

function bindDetailZoom() {
  const main = $('.detail-main', detail);
  if (!main || main.dataset.zoomBound === '1') return;
  main.dataset.zoomBound = '1';
  let touchStartX = 0;
  let touchStartY = 0;
  let touchMoved = false;

  main.addEventListener('touchstart', e => {
    const t0 = e.touches && e.touches[0];
    if (!t0) return;
    touchStartX = t0.clientX;
    touchStartY = t0.clientY;
    touchMoved = false;
  }, { passive: true });

  main.addEventListener('touchmove', e => {
    const t0 = e.touches && e.touches[0];
    if (!t0) return;
    if (Math.abs(t0.clientX - touchStartX) > 12 || Math.abs(t0.clientY - touchStartY) > 12) {
      touchMoved = true;
    }
  }, { passive: true });

  main.addEventListener('touchend', e => {
    if (touchMoved) return;
    if (e.target.closest && e.target.closest('.image-nav')) return;
    if (e.target.closest && e.target.closest('#mainImage, .detail-main')) {
      e.preventDefault();
      e.stopPropagation();
      openCurrentDetailImage();
    }
  }, { passive: false });

  main.addEventListener('click', e => {
    if (e.target.closest && e.target.closest('.image-nav')) return;
    if (e.target.closest && e.target.closest('#mainImage, .detail-main')) {
      e.preventDefault();
      e.stopPropagation();
      openCurrentDetailImage();
    }
  });
}

function openDetail(code) {
  const p = PRODUCTS.find(x => codeOf(x) === code);
  if (!p || !visibleToAudience(p)) return;
  currentProduct = p;
  trackDetailDwell();
  detailOpenedAt = Date.now();
  detailOpenedCode = codeOf(p);
  trackShowroomEvent('view_item', {
    currency: 'KRW',
    value: Number(p.price || 0),
    search_term: q.value.trim() || '',
    items: [{
      item_id: codeOf(p),
      item_name: displayName(p),
      item_category: p.category || '',
      item_category2: p.supplier || p.vendor || '',
      item_list_name: p.collectionName || p.collection || '',
      price: Number(p.price || 0),
      quantity: 1
    }]
  });
  currentImages = imageListFor(p);
  currentImageIndex = 0;
  const labelTags = [isNew(p) ? 'NEW' : '', (p.steady || hasTag(p, 'STEADY')) ? 'STEADY' : '', isBest(p) ? 'BEST' : '', isFittingAvailable(p) ? t('fittingAvailable') : '', isSameDayCandidate(p) ? t('sameDay') : '', sizeBadgeText(p), isLuxuryCandidate(p) ? '럭셔리' : ''].filter(Boolean).slice(0, 5);
  const pointItems = publicPoints(p);
  detail.innerHTML = `<div class="body">
    <section class="visual">
      <div class="main detail-main">${currentImages[0] ? `<img id="mainImage" class="zoomable-image" loading="eager" decoding="async" data-index="0" src="${img(currentImages[0].url)}" data-full="${img(currentImages[0].url)}" alt="${displayName(p)}">` : 'NO IMAGE'}${currentImages.length > 1 ? `<button class="image-nav image-prev" type="button" data-dir="-1" aria-label="${t('imagePrev')}">‹</button><button class="image-nav image-next" type="button" data-dir="1" aria-label="${t('imageNext')}">›</button><span class="image-counter">1 / ${currentImages.length}</span>` : ''}</div>
      <div class="thumbs">${currentImages.map((im, i) => `<button class="thumb ${i === 0 ? 'on' : ''}" type="button" data-i="${i}" aria-current="${i === 0 ? 'true' : 'false'}"><img loading="lazy" decoding="async" src="${img(im.url)}" alt="${displayName(p)} ${i + 1}"></button>`).join('')}</div>
    </section>
    <section class="copy">
      <div class="tags">${labelTags.map(x => `<span>${localizedLabelText(x)}</span>`).join('')}</div>
      <h2>${displayName(p)}</h2>
      <div class="detail-code-badge" aria-label="${t('productCode')} ${displayCode(p)}"><span>${t('productCode')}</span><strong>${displayCode(p)}</strong></div>
      ${detailPriceBlock(p)}
      ${componentPriceBlock(p)}
      ${!p.price ? `<p class="detail-price-note">${t('detailPriceNote')}</p>` : ''}
      <div class="detail-lead">
        <span class="lead-label">NICE PICK</span>
        <p>${detailLeadCopy(p)}</p>
      </div>
      <div class="detail-highlight">
        ${detailHighlightItems(p).map(x => `<span>${x}</span>`).join('')}
      </div>
      <div class="spec">
        ${specCells(p)}
      </div>
      ${tiaraOrderOptionsBlock(p)}
      ${sizeGuideBlock(p)}
      ${p.sizeReferenceNote ? `<p class="common-note">${safeText(p.sizeReferenceNote)}</p>` : ''}
      ${p.modelReference ? `<div class="box wear-guide"><b>${({ko:'참고 모델 착용 정보',en:'Reference model fit',zh:'参考模特试穿信息',ja:'参考モデル着用情報'}[LANG] || '참고 모델 착용 정보')}</b><p>${p.modelReference.height}cm / ${p.modelReference.weight}kg${p.modelReference.wearing ? ` · ${p.modelReference.wearing}${LANG === 'ko' ? ' 착용' : ''}` : ''}</p></div>` : ''}
      ${(['NICE_1216','ANC_26FW4','JESSICA_WINTER_2026','NICE_1107','NICE_1128'].includes(p.sourceInfo)) && (!structuredSizeTables(p) || !p.fabric || !Array.isArray(p.wearTables) || !p.wearTables.length) ? `<p class="common-note">${({ko:'표기되지 않은 실측, 소재 혼용률 및 착용 특성(안감·신축성·비침 등)은 문의해 주세요.',en:'Please enquire for exact measurements, fabric composition, lining, stretch and transparency.',zh:'详细实测、面料成分、里衬及弹性等请咨询。',ja:'実寸・素材混率・裏地・伸縮性等はお問い合わせください。'}[LANG] || '')}</p>` : ''}
      ${wearInfoBlock(p)}
      ${productInfoImageBlock(p)}
      ${colorOptionsBlock(p)}
      ${coordinatedBlock(p)}
      <p class="common-note">${t('commonNote')}</p>
      <div class="cta detail-cta">
        <button class="kakao detail-contact" type="button" data-mode="product"><span class="kakao-logo">TALK</span><span>${t('productAsk')}</span></button>
        <a class="insta" href="${INSTA_URL}" target="_blank" rel="noopener noreferrer">${instaIcon()}<span>${t('instaAsk')}</span></a>
      </div>
    </section>
  </div>`;
  modal.classList.add('open');
  document.body.classList.add('detail-open');
  openModalHistory(code);
  $$('.thumb', detail).forEach(b => b.onclick = e => {
    e.preventDefault();
    e.stopPropagation();
    setDetailImage(Number(b.dataset.i));
  });
  $$('.image-nav', detail).forEach(b => b.onclick = e => {
    e.preventDefault();
    e.stopPropagation();
    moveDetailImage(Number(b.dataset.dir));
  });
  bindDetailSwipe();
  bindDetailZoom();
  $$('.detail-contact', detail).forEach(b => b.onclick = () => contactProduct(p, b.dataset.mode));
  $$('.color-option', detail).forEach(b => b.onclick = () => openDetail(b.dataset.code));
  $$('.coord-link', detail).forEach(b => b.onclick = () => openDetail(b.dataset.code));
}
function bindCards() {
  $$('.card').forEach(el => el.onclick = () => openDetail(el.dataset.code));
  $$('.card-heart').forEach(btn => btn.onclick = e => {
    e.preventDefault();
    e.stopPropagation();
    btn.classList.toggle('on');
    btn.textContent = btn.classList.contains('on') ? '♥' : '♡';
    btn.setAttribute('aria-pressed', btn.classList.contains('on') ? 'true' : 'false');
  });
  $$('.card-similar').forEach(btn => btn.onclick = e => {
    e.stopPropagation();
    const p = PRODUCTS.find(x => codeOf(x) === btn.dataset.code);
    if (p) showSimilar(p);
  });
  $$('.similar-close').forEach(btn => btn.onclick = () => {
    SIMILAR_CODE = '';
    render();
  });
}
function openVipModal() {
  if (!vipModal) return;
  vipInput.value = '';
  vipMessage.textContent = '';
  vipMessage.className = 'vip-message';
  vipModal.classList.add('open');
  setTimeout(() => vipInput.focus(), 60);
}
function closeVipModal() {
  if (vipModal) vipModal.classList.remove('open');
}
function bindVipControls() {
  $$('.vip-open').forEach(el => el.onclick = () => {
    if (isVipActive()) applyView('SAME_DAY', { push: true, scroll: true });
    else openVipModal();
  });
  $$('.vip-clear').forEach(el => el.onclick = () => {
    clearVip();
    FILTER = 'HOME';
    q.value = '';
    buildQuick();
    buildChips();
    render();
  });
}
$('#close').onclick = () => closeDetail();

detail.addEventListener('click', e => {
  const nav = e.target.closest && e.target.closest('.image-nav');
  if (nav) {
    e.preventDefault();
    e.stopPropagation();
    moveDetailImage(Number(nav.dataset.dir || 0));
    return;
  }
  const thumb = e.target.closest && e.target.closest('.thumb');
  if (thumb) {
    e.preventDefault();
    e.stopPropagation();
    setDetailImage(Number(thumb.dataset.i || 0));
  }
});

document.addEventListener('keydown', e => {
  if (!modal.classList.contains('open')) return;
  const tag = (document.activeElement && document.activeElement.tagName || '').toLowerCase();
  if (['input', 'textarea', 'select'].includes(tag)) return;
  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    moveDetailImage(-1);
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    moveDetailImage(1);
  }
});

modal.onclick = e => { if (e.target === modal) closeDetail(); };
chips.onclick = e => {
  const b = e.target.closest('.chip');
  if (!b) return;
  applyView(b.dataset.f, { push: true, scroll: true });
};
quick.onclick = e => {
  const b = e.target.closest('.quick-chip');
  if (!b) return;
  if (b.dataset.q === '전체') {
    trackShowroomEvent('quick_search_click', { search_term: '전체' });
    applyView('ALL', { search: '', push: true, scroll: true });
    return;
  }
  trackShowroomEvent('quick_search_click', { search_term: b.dataset.q });
  applyView('ALL', { search: b.dataset.q, push: true, scroll: true });
};
if (langSwitcher) {
  langSwitcher.onclick = e => {
    const b = e.target.closest('.lang-chip');
    if (!b) return;
    setLanguage(b.dataset.lang);
  };
}
const showroomHomeReturn = document.getElementById('showroomHomeReturn');
if (showroomHomeReturn) showroomHomeReturn.addEventListener('click', () => {
  searchHistoryActive = false;
  applyView('HOME', { push: true, scroll: true });
});
q.oninput = () => {
  const hasSearch = !!q.value.trim();
  if (hasSearch && (FILTER === 'HOME' || tiaraNameSearchCodes(q.value.trim())?.length)) FILTER = 'ALL';
  if (!hasSearch) FILTER = 'HOME';
  buildChips();
  render();
  if (hasSearch) scheduleSearchTracking();
  const nextUrl = hasSearch ? `#view-${FILTER.toLowerCase()}` : location.pathname;
  const nextState = { niceView: true, filter: FILTER, search: q.value };
  if (hasSearch && !searchHistoryActive) {
    // 제품번호 검색 후 뒤로가기를 눌렀을 때 브라우저 밖으로 나가지 않고 쇼룸 홈으로 돌아가도록 검색 상태를 1회 push합니다.
    history.pushState(nextState, '', nextUrl);
    searchHistoryActive = true;
  } else {
    history.replaceState(nextState, '', nextUrl);
    searchHistoryActive = hasSearch;
  }
};
if (vipModal) {
  $('#vipClose').onclick = closeVipModal;
  $('#vipCancel').onclick = closeVipModal;
  $('#vipSubmit').onclick = () => {
    if (vipInput.value.trim().toUpperCase() === vipCode()) {
      setVipActive();
      vipMessage.textContent = t('vipOk');
      vipMessage.className = 'vip-message ok';
      setTimeout(() => {
        closeVipModal();
        FILTER = 'HOME';
        q.value = '';
        buildQuick();
        buildChips();
        render();
      }, 500);
    } else {
      vipMessage.textContent = t('vipError');
      vipMessage.className = 'vip-message error';
    }
  };
  vipModal.onclick = e => { if (e.target === vipModal) closeVipModal(); };
  vipInput.onkeydown = e => { if (e.key === 'Enter') $('#vipSubmit').click(); };
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    closeDetail();
    closeVipModal();
  }
});
window.addEventListener('pagehide', () => {
  trackDetailDwell();
  const seconds = Math.max(1, Math.round((Date.now() - pageOpenedAt) / 1000));
  trackShowroomEvent('showroom_dwell', { dwell_seconds: seconds });
});

window.addEventListener('popstate', e => {
  if (modal.classList.contains('open')) {
    closeDetail(true);
    return;
  }
  const state = e.state && e.state.niceView ? e.state : { filter: 'HOME', search: '' };
  FILTER = state.filter || 'HOME';
  q.value = state.search || '';
  searchHistoryActive = !!q.value.trim();
  buildChips();
  render();
});
Promise.all([
  fetch('./products.json?v=' + VERSION).then(r => r.json()),
  fetch('./products-929.json?v=' + VERSION).then(r => r.ok ? r.json() : []),
  fetch('./products-silhouette.json?v=' + VERSION).then(r => r.ok ? r.json() : []),
  fetch('./products-tiara1001.json?v=' + VERSION).then(r => r.ok ? r.json() : []),
  fetch('./products-silhouette-1012.json?v=' + VERSION).then(r => r.ok ? r.json() : []),
  fetch('./products-t059.json?v=' + VERSION).then(r => r.ok ? r.json() : []),
  fetch('./products-info-1007.json?v=' + VERSION).then(r => r.ok ? r.json() : {}),
  fetch('./products-info-1017.json?v=' + VERSION).then(r => r.ok ? r.json() : {}),
  fetch('./products-1018.json?v=' + VERSION).then(r => r.ok ? r.json() : []),
  fetch('./products-tiara-1020.json?v=' + VERSION).then(r => r.ok ? r.json() : []),
  fetch('./products-1107.json?v=' + VERSION).then(r => r.ok ? r.json() : []),
  fetch('./products-jessica-winter-2026.json?v=' + VERSION).then(r => r.ok ? r.json() : []),
  fetch('./products-anc-5101-5180.json?v=' + VERSION).then(r => r.ok ? r.json() : []),
  fetch('./products-1128.json?v=' + VERSION).then(r => r.ok ? r.json() : []),
  fetch('./products-1216.json?v=' + VERSION).then(r => r.ok ? r.json() : [])
])
  .then(([baseProducts, new929, silhouetteNew, tiara1001, silhouette1012, t059Patch, productInfo1007, productInfo1017, oct18New, tiara1020, nov1107, jessicaWinter2026, ancWinterNew, nov1128, dec1216]) => {
    const merged = new Map();
    [...silhouette1012, ...new929, ...silhouetteNew, ...tiara1001, ...t059Patch, ...baseProducts, ...oct18New, ...tiara1020, ...nov1107, ...jessicaWinter2026, ...ancWinterNew, ...nov1128, ...dec1216].forEach(p => merged.set(codeOf(p), p));
    const infoOverrides = productInfo1007 && typeof productInfo1007 === 'object' ? productInfo1007 : {};
    const infoOct17 = productInfo1017 && typeof productInfo1017 === 'object' ? productInfo1017 : {};
    PRODUCTS = [...merged.values()]
      .map(p => ({ ...p, ...(infoOverrides[codeOf(p)] || {}), ...(infoOct17[codeOf(p)] || {}) }))
      .filter(p => !isShowroomExcludedProduct(p))
      .map(applyProductOverrides)
      .map(applyTiaraOrderOptions)
      .map(normalizeProduct);
    const linkedProductCode = new URLSearchParams(location.search).get('product');
    history.replaceState({ niceView: true, filter: FILTER, search: q.value }, '', location.pathname + location.search);
    updateStaticLanguage();
    buildLangSwitcher();
    buildQuick();
    buildChips();
    render();
    if (linkedProductCode && PRODUCTS.some(p => codeOf(p) === linkedProductCode && p.vipOnly !== true && visibleToAudience(p))) openDetail(linkedProductCode);
  })
  .catch(() => {
    if (location.protocol === 'file:') {
      grid.innerHTML = `<section class="file-preview-help">
        <strong>쇼룸은 웹 미리보기 주소로 열어주세요.</strong>
        <p>브라우저에서 HTML 파일을 직접 열면 보안 정책 때문에 상품 데이터를 읽을 수 없습니다.</p>
        <a href="http://127.0.0.1:8765/">정상 쇼룸 미리보기 열기</a>
      </section>`;
      return;
    }
    grid.innerHTML = `<div class="empty">${t('dataFail')}</div>`;
  });
