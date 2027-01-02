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
const VERSION = 'nice_showroom_20270102_earlier_season_details';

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
const NICE_PICK_TOTAL_LIMIT = 52;
const NICE_PICK_CODES = [
  "T613",
  "T488",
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
      search_term: isSpecificTiaraNameSearch(term) ? 'supplier_name_search' : term,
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
const isDecemberNew = p => ['NICE_1229','NICE_1216'].includes(p.sourceInfo);
const isLuxuryNew929Product = p => isDecemberNew(p) && p.supplier !== '티아라';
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

  // Preserve verified source measurements; never calculate missing cells from other sizes.
  if (p.productInfoVerifiedOn && Array.isArray(p.productInfoSource) &&
      Array.isArray(p.sizeTables) && p.sizeTables.length &&
      Array.isArray(p.wearTables) && p.wearTables.length) {
    p.size = '55(S) / 66(M) / 77(L)';
    p.sizeInfo = p.size;
    p.sizeTags = ['55', '66', '77'];
    p.size77Available = true;
    p.size88Available = false;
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
  if (p.sourceInfo === 'NICE_1229') return /(^|[^0-9])77([^0-9]|$)/.test(String(p.size || ''));
  if (isWideSizeSupplier(p)) return true;
  return (p.sizeTags || []).some(x => String(x) === '77') || /(^|[^0-9])77([^0-9]|$)/.test(String(p.size || p.sizeInfo || ''));
}
function isSize88Available(p) {
  if (p.sourceInfo === 'NICE_1229') return p.size88Available === true || /(^|[^0-9])88([^0-9]|$)/.test(String(p.size || ''));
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
  if (p.sourceInfo === 'NICE_1229') return false;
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
  if (p.sourceInfo === 'NICE_1229') score += 85000;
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
  return [...list].sort((a, b) => Number(b.sourceInfo === 'NICE_1229') - Number(a.sourceInfo === 'NICE_1229') || order(a.supplier) - order(b.supplier) || String(a.supplier || '').localeCompare(String(b.supplier || ''), 'ko') || codeNumber(b) - codeNumber(a) || codeOf(b).localeCompare(codeOf(a), 'ko'));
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
const TIARA_NAME_SEARCH_INDEX = {"439127":["TIA-S935","TIA-S936","TIA-S937"],"15brkwp":["TIA-S867"],"6t5zlf":["TIA-S867"],"8jmg81":["TIA-S867"],"72mfxj":["TIA-S867"],"19dgnjt":["TIA-S867"],"mud8fh":["TIA-S900","TIA-S901"],"1hfgocf":["TIA-S900","TIA-S901"],"54u9ml":["TIA-S900","TIA-S901"],"9p9itv":["TIA-S900","TIA-S901"],"ihtl05":["TIA-S900","TIA-S901"],"jn4cd5":["TIA-S867"],"60jjcv":["TIA-S867"],"g6vb7l":["TIA-S867"],"doasmb":["N260111"],"1pjset3":["N260111"],"jr53kb":["N260111"],"ixy0lb":["N260116","N260119"],"h4c3k5":["N260116","N260119"],"43i84o":["N260118"],"56ph2b":["N260118"],"pefnt7":["N260118"],"1pobh6o":["N260119"],"1p27wx":["N260119"],"hhnjqi":["N260150","N260151","N260152","N260153"],"1hjw0ip":["N260218"],"1g4zro9":["N260218"],"pknl8j":["N260218"],"1e0913z":["N260218"],"1c4iwh5":["N260218"],"1vvx0mp":["N260134","N260222"],"1jx0bz5":["N260134","N260222"],"1bvzohv":["N260134","N260222"],"1jo88ez":["N260224"],"1x3noav":["N260224"],"1b39w69":["N260224"],"1yq5u9f":["S662"],"yewpd3":["S662"],"1kdw257":["S662"],"pxrii1":["S662"],"j3ct0p":["S662"],"yzk4a7":["S663","S664"],"19faafr":["S663","S664"],"15mbug3":["S663","S664"],"1b3hrlr":["S663","S664"],"152hamh":["S663","S664"],"mnqixd":["S665","S667","S668","S669"],"1ugaicp":["S665","S667","S668","S669"],"17tvod9":["S665","S667","S668","S669"],"1mcmo70":["S665","S667","S668","S669"],"n6a3c3":["S665","S667","S668","S669"],"jnlg2h":["S676","S677"],"1t578ip":["S676","S677"],"chuy5h":["S676","S677"],"1s5ssic":["S676","S677"],"13sjzgr":["S676","S677"],"gejdkl":["S678","S679","S680"],"5enyhp":["S678","S679","S680"],"lcklnt":["S678","S679","S680"],"1ia63a8":["S678","S679","S680"],"nfkhy7":["S678","S679","S680"],"1iz8ts":["S681","S682"],"h0178o":["S681","S682"],"1a48jy4":["S681","S682"],"1gjbh7r":["S681","S682"],"vv5ryo":["S681","S682"],"1slpocp":["S701","S702"],"wgcb5p":["S701","S702"],"17az4rr":["S701","S702"],"oga9n9":["S703","S704","S705"],"1gqg14t":["S703","S704","S705"],"do437t":["S703","S704","S705"],"4kxjy8":["S703","S704","S705"],"18xfoqn":["S703","S704","S705"],"1l2r00t":["S706","S707","S708"],"1i4iygl":["S706","S707","S708"],"11uh1gx":["S706","S707","S708"],"rp1so":["S706","S707","S708"],"3se1s7":["S706","S707","S708"],"1lypdo7":["S711","S712"],"1jpyw3z":["S711","S712"],"1j2pruj":["S711","S712"],"hgib4a":["S711","S712"],"kn25lx":["S711","S712"],"ej8o74":["S713","S714","S715","S716"],"sadw2g":["S713","S714","S715","S716"],"mmbm6k":["S713","S714","S715","S716"],"16hiyif":["S713","S714","S715","S716"],"17ysd4w":["S713","S714","S715","S716"],"1cb1fkc":["S717","S718"],"g5lc84":["S717","S718"],"ho7zr4":["S717","S718"],"1jcds8j":["S717","S718"],"dvw1b8":["S717","S718"],"xep0wz":["S737","S738"],"fh0xvb":["S737","S738"],"1mr6eh7":["S737","S738"],"h7hawd":["S737","S738"],"k2gcwl":["S737","S738"],"1lvpf9j":["S737","S738"],"15xnnrj":["S739","S740"],"1dbl20n":["S739","S740"],"1goqfvt":["S739","S740"],"1tioeax":["S739","S740"],"18m1657":["S739","S740"],"2nxppv":["S741","S742"],"1iolxpn":["S741","S742"],"19pamdb":["S741","S742"],"7te6bn":["S741","S742"],"soqxkd":["S741","S742"],"lbs4ih":["S743","S744"],"hh0dht":["S743","S744"],"vx0azl":["S743","S744"],"18eogz5":["S743","S744"],"1efpd6b":["S743","S744"],"m7llf9":["S745","S746"],"984t5t":["S745","S746"],"1qvuov1":["S745","S746"],"1i7nqux":["S745","S746"],"18txkm1":["S745","S746"],"8jnpm3":["S745","S746"],"g8qb7b":["S747","S748","S749"],"nk5nn7":["S747","S748","S749"],"1p4dcxr":["S747","S748","S749"],"1hcebx3":["S747","S748","S749"],"zadbaj":["S747","S748","S749"],"1b16btx":["S747","S748","S749"],"erd0jr":["S750","S751"],"1huyjkz":["S750","S751"],"1t8sojz":["S750","S751"],"19lf0yl":["S750","S751"],"by9yzp":["S750","S751"],"sbh6yf":["S750","S751"],"n099z0":["S752","S753","S754","S755"],"11s2x8g":["S752","S753","S754","S755"],"jp799o":["S752","S753","S754","S755"],"19p3ki1":["S752","S753","S754","S755"],"1bqjnk9":["S752","S753","S754","S755"],"1rpwnwb":["S752","S753","S754","S755"],"17sykhd":["S973","S974"],"9luf2i":["S973","S974"],"1dbre":["S973","S974"],"y80kc2":["S980"],"7alih5":["S981"],"t6fvuv":["S983","SEP09-S982"],"mp52yn":["S983","SEP09-S982"],"2i8xzf":["S983","SEP09-S982"],"jzdxp6":["S983","SEP09-S982"],"bd54t1":["S983","SEP09-S982"],"16icz4n":["S984"],"16q6ltb":["S984"],"1wdssxl":["S984"],"79rlyl":["S985","S986","S987"],"1xoegpx":["S985","S986","S987"],"134ag01":["S985","S986","S987"],"ej4pyg":["S985","S986","S987"],"1flcvg7":["S985","S986","S987"],"yz1s9k":["S988"],"18c3i30":["S988"],"z8i8dg":["S988"],"1h477ll":["S989"],"z5j1c1":["S989"],"1jjk18l":["S989"],"wlw1bo":["S989"],"1nhygb":["S989"],"unwuz5":["S993"],"12zdirp":["S993"],"i24v1b":["S993"],"zffyx":["S994","S995","S996"],"1hwbyct":["S994","S995","S996"],"1rg3zxz":["S994","S995","S996"],"alr1h9":["SEP09-S980","SEP09-S981"],"161yld5":["SEP09-S980","SEP09-S981"],"b1pa3f":["SEP09-S980","SEP09-S981"],"18vcsds":["T013","T014"],"1fp26as":["T013","T014"],"18tcbu4":["T013","T014"],"saw2d1":["T015","T016","T017"],"zp2c9t":["T015","T016","T017"],"fyoj37":["T015","T016","T017"],"c93ao6":["T018","T019","T020"],"17y7aem":["T018","T019","T020"],"s5zcl6":["T018","T019","T020"],"iry65p":["T018","T019","T020"],"17ceq0q":["T018","T019","T020"],"1ybl85":["T021","T022","T023"],"1q86x5t":["T021","T022","T023"],"ok7k2r":["T021","T022","T023"],"18xjzxc":["T024","T025"],"1y4bhko":["T024","T025"],"1xxk3u4":["T024","T025"],"1ylufpz":["T024","T025"],"cx4twz":["T026","T027"],"grzjnb":["T026","T027"],"uu9n4t":["T026","T027"],"kixwdh":["T026","T027"],"ojnxmo":["T040","T041","T042"],"t6dg2o":["S979","T040","T041","T042"],"1f59fix":["S982","T040","T041","T042"],"1fqizp5":["S982","T040","T041","T042"],"xl49aj":["S982","T040","T041","T042"],"1j11umv":["T043","T044"],"emrucb":["T043","T044"],"1s0zczr":["T043","T044"],"12e11pd":["T043","T044"],"1ujyudk":["T045","T046"],"1p50w9x":["T045","T046"],"tkmxz1":["T045","T046"],"1884frz":["T045","T046"],"1sn345r":["T047","T048","T049"],"zsx40p":["T047","T048","T049"],"4i8jqx":["T047","T048","T049"],"141uk7f":["T047","T048","T049"],"1y2f04m":["T050"],"k5xrtj":["T050"],"y2c1qq":["T051"],"1k7yua2":["T051"],"1sqy8ey":["T051"],"1gexn1b":["T051"],"75ky9h":["T051"],"h8txel":["T051"],"lioxbd":["T051"],"19n9puo":["T051"],"1gkeuub":["T052","T053","T054"],"kzdh7k":["T052","T053","T054"],"tleht9":["T052","T053","T054"],"ffrwyd":["T052","T053","T054"],"hbvbnr":["T052","T053","T054"],"6pq6b1":["T070","T071","T072"],"1sdr92d":["T070","T071","T072"],"1uziept":["T070","T071","T072"],"noebqg":["T070","T071","T072"],"1xs5p6f":["T070","T071","T072"],"13v0qdk":["T073","T074","T075","T345"],"c8f40g":["T074","T075"],"wv1bys":["T073","T074","T075","T345"],"1dpzzfz":["T074","T075"],"1e23n8o":["T073","T074","T075","T345"],"1sidf33":["T076","T077"],"1brzqav":["T076","T077"],"l3oif7":["T076","T077"],"1ncmcwy":["T076","T077"],"esuynh":["T076","T077"],"4v3jfn":["T078","T079","T080","T081"],"11oue9j":["T078","T079","T080","T081"],"oy02h7":["T078","T079","T080","T081"],"sck71l":["T078","T079","T080","T081"],"db5grt":["T078","T079","T080","T081"],"fmn8b":["T078","T079","T080","T081"],"2x8bz3":["T082"],"1qj789j":["T082"],"272h3l":["T082"],"tif625":["T083","T084","T085"],"66jyqt":["T083","T084","T085"],"1czd7nl":["T083","T084","T085"],"1g6pl9k":["T083","T084","T085"],"1nlxs53":["T083","T084","T085"],"1ti9wzq":["T105","T106","T107"],"oj2j8u":["T105","T106","T107"],"1wqf116":["T105","T106","T107"],"vawqb1":["T105","T106","T107"],"ewvsu2":["T105","T106","T107"],"lz42rd":["T108","T109","T110"],"73e87h":["T108","T109","T110"],"13u19xz":["T108","T109","T110"],"yfl2tk":["T111","T112","T113"],"tgou1c":["T111","T112","T113"],"1owqtw4":["T111","T112","T113"],"1knytyn":["T111","T112","T113"],"106a4bs":["T111","T112","T113"],"t156np":["T114","T115","T116"],"1n45d5t":["T114","T115","T116"],"5ugufx":["T114","T115","T116"],"ojg23t":["T114","T115","T116"],"1e37t49":["T114","T115","T116"],"b0v9cr":["T114","T115","T116"],"122j88m":["T117"],"on72bi":["T117"],"yko0r2":["T117"],"bv37g3":["T117"],"crp23j":["T117","T117-ALT","T118","T119"],"aq4qlj":["T117","T117-ALT","T118","T119"],"1cc45ij":["T117","T117-ALT","T118","T119"],"1nahr96":["T117","T117-ALT","T118","T119"],"1gqkkc5":["T117","T117-ALT","T118","T119"],"qdndsp":["T120","T121"],"zva841":["T120","T121"],"11rxsht":["T120","T121"],"19jm28h":["T120","T121"],"1as90wj":["T120","T121"],"m69w1":["T141","T142"],"gwqhh1":["T141","T142"],"1i8z2l5":["T141","T142"],"ej3hf6":["T141","T142"],"1x0aj84":["T141","T142"],"1291yym":["T141","T142"],"3ldkl9":["T143","T144","T145","T146"],"1gv6e5h":["T143","T144","T145","T146"],"z5i6lf":["T143","T144","T145","T146"],"a1s9a7":["T143","T144","T145","T146"],"1640utl":["T143","T144","T145","T146"],"nfguat":["T147","T148","T149","T150"],"9nc4f5":["T147","T148","T149","T150"],"1wqhop6":["T147","T148","T149","T150"],"kufn18":["T147","T148","T149","T150"],"12a6eeu":["T147","T148","T149","T150"],"1njnep2":["T151"],"1onn8m6":["T151"],"1w0hd0m":["T151"],"1f5xbhp":["T151"],"cl50mx":["T151"],"lb0p51":["T151"],"lw358x":["T152","T153"],"1st6yy1":["T152","T153"],"1vptlb1":["T152","T153"],"1almvwc":["T152","T153"],"1nvom77":["T152","T153"],"37kloz":["T154","T155","T156","T157"],"1o0vx3n":["T154","T155","T156","T157"],"po63cl":["T154","T155","T156","T157"],"1bvjf30":["T179","T180"],"1yb78br":["T179","T180"],"3z8qsb":["T179","T180"],"b9f8ol":["T179","T180"],"fa1ilz":["T181","T182"],"1hfldzj":["T181","T182"],"36qgjf":["T181","T182"],"iqmuve":["T181","T182"],"wzavvp":["T181","T182"],"1v59sad":["T183","T184","T185"],"7rzxpd":["T183","T184","T185"],"3xzf6l":["T183","T184","T185"],"6oyj59":["T183","T184","T185"],"1xzc6dx":["T183","T184","T185"],"3q0eiv":["T183","T184","T185"],"y2w8kr":["T186","T187"],"1kakeuj":["T186","T187"],"70z2gt":["T186","T187"],"f71gtz":["T188"],"1e8x6vj":["T188"],"7gdcfv":["T188"],"1t3sv62":["T188"],"pydx45":["T188"],"12h7637":["T189"],"10nbx05":["T190","T191"],"1r8935":["T190","T191"],"1fixdvn":["T190","T191"],"og5jej":["T192","T193","T194"],"122r8d7":["T192","T193","T194"],"1219q8d":["T192","T193","T194"],"1n4j3ov":["T195","T196","T197"],"6zt5nb":["T195","T196","T197"],"d9rf0z":["T195","T196","T197"],"ecph2q":["T195","T196","T197"],"mep8il":["T195","T196","T197"],"1bfyjkt":["T198","T199"],"4tet1":["T198","T199"],"1vfe2cx":["T198","T199"],"1xd15aw":["T198","T199"],"1pgha9z":["T198","T199"],"jvfles":["T200","T201","T202","T203"],"k9n533":["T200","T201","T202","T203"],"6wg12v":["T200","T201","T202","T203"],"h74172":["T204","T205"],"1ouvrx3":["T206","T207"],"utb5wv":["T206","T207"],"hogu1":["T206","T207"],"k7j6lb":["T208"],"1wtwxzr":["T208"],"mg9jm9":["T208"],"1rkx1kv":["T209"],"13helmv":["T209"],"2yy8tf":["T209"],"16za05e":["T209"],"a7n87h":["T209"],"gbv7gt":["T210"],"ss7q1":["T210"],"v6b71n":["T210"],"18hdppx":["T211","T212","T213"],"1s2kdwd":["T211","T212","T213"],"c2q2zt":["T211","T212","T213"],"2fuqzk":["T211","T212","T213"],"8sgs0v":["T211","T212","T213"],"1ejnucp":["T214"],"11zi829":["T214"],"15uu6t1":["T214"],"171t5b8":["T214"],"1pf6wr":["T214"],"4vwhut":["T282"],"vws2b5":["T282"],"25q7yr":["T280","T281","T282"],"1ifkkuj":["T274","T275","T276","T309","T310"],"c6oj37":["T274","T275","T276","T309","T310"],"vnmw7b":["T274","T275","T276","T309","T310"],"10lxyoe":["T274","T275","T276","T309","T310"],"1tsthy9":["T274","T275","T276","T309","T310"],"xfbls5":["T311"],"1g0x3la":["T312"],"19ucsyu":["T312"],"6f1qn2":["T312"],"8rdkgi":["T313","T314"],"6yenmh":["T313","T314"],"5buxnl":["T313","T314"],"1q2jprs":["T315","T359"],"q68j3g":["T315"],"17iiuh0":["T315","T359"],"1fkfwvh":["T316","T317"],"mn4hv9":["T316","T317"],"fdhdfj":["T316","T317"],"8zx5hf":["T316","T317"],"yjg2r1":["T316","T317"],"s7a4n6":["T318"],"puw6p5":["T318"],"edvzjl":["T318"],"12h2jpx":["T319","T320","T321"],"b8nfh":["T319","T320","T321"],"z3m7jb":["T319","T320","T321"],"19mkyfv":["T319","T320","T321"],"4uwtit":["T319","T320","T321"],"1x45cq8":["T322"],"owvxyg":["T322"],"1fwz5mk":["T322"],"1metbfr":["T322"],"sexn2o":["T322"],"42pnpx":["T323","T324","T325"],"1plx1ul":["T323","T324","T325"],"14mdfjr":["T323","T324","T325"],"k5tea3":["T323","T324","T325"],"u4y3d1":["T323","T324","T325"],"fmqwyz":["T326","T327"],"ae4h6n":["T326","T327"],"uqi4jn":["T326","T327"],"1ufdf9x":["T326","T327"],"kosz0t":["T326","T327"],"4q2l73":["T326","T327"],"jossle":["T328","T329"],"i2d3qh":["T328","T329"],"aqw6b5":["T328","T329"],"w1lq8b":["T330","T331","T332","T333","T334"],"1y8r6gz":["T330","T331","T332","T333","T334"],"xpktl8":["T330","T331","T332","T333","T334"],"q8ux2i":["T330","T331","T332","T333","T334"],"1xku6gk":["T330","T331","T332","T333","T334"],"179sfkb":["T335","T336"],"qt22vf":["T335","T336"],"zuiba5":["T335","T336"],"a6bg5p":["T337","T338","T339"],"z1ldsl":["T337","T338","T339"],"ougwph":["T337","T338","T339"],"1rqr2a5":["T337","T338","T339"],"izrvm7":["T337","T338","T339"],"13gp8ei":["T355","T356","T357","T358"],"1eyk1c2":["T355","T356","T357","T358"],"13amkrq":["T355","T356","T357","T358"],"wshs6p":["T355","T356","T357","T358"],"xhtl12":["T355","T356","T357","T358"],"nmc1dn":["T360","T361","T362"],"ps69ir":["T360","T361","T362"],"17wzzp3":["T360","T361","T362"],"ry537i":["T360","T361","T362"],"1tuz33l":["T360","T361","T362"],"pgdeab":["T363","T364"],"4ca063":["T363","T364"],"16aaii7":["T363","T364"],"tzk5xi":["T363","T364"],"1sdz8eh":["T363","T364"],"fe53dw":["T365","T366","T367"],"da41xo":["T365","T366","T367"],"1gn7gzc":["T365","T366","T367"],"1yww4kb":["T365","T366","T367"],"16zc530":["T365","T366","T367"],"18v6idv":["T368","T369","T370"],"1vz6o9n":["T368","T369","T370"],"1p9bcq7":["T368","T369","T370"],"142xiiu":["T368","T369","T370"],"an0fnt":["T368","T369","T370"],"gvwwsw":["T371","T372","T373"],"hjdsx7":["T371","T372","T373"],"1nfzc7n":["T371","T372","T373"],"as63dl":["T374","T375"],"1yyjco1":["T374","T375"],"7ww9yd":["T374","T375"],"m0w0no":["T374","T375"],"1whl0zv":["T374","T375"],"r7zcih":["T392","T393","T394"],"5f24i9":["T392","T393","T394","T618"],"n8tqm9":["T392","T393","T394","T618"],"1ecwso3":["T392","T393","T394","T618"],"tj0b8p":["T395","T396","T397"],"3tq6o1":["T395","T396","T397"],"1bggi4w":["T395","T396","T397"],"12tutw6":["T395","T396","T397"],"1wy9z8w":["T395","T396","T397"],"97rsxj":["T398","T399"],"n8a0m7":["T398","T399"],"1q2t1fb":["T398","T399"],"16rf763":["T398","T399"],"1e47klh":["T398","T399"],"1szlagh":["T400","T401","T402"],"1b1xg7d":["T400","T401","T402"],"1e0u49b":["T400","T401","T402"],"1ehh9tf":["T400","T401","T402"],"13kiv25":["T400","T401","T402"],"1gt2jb9":["T403"],"1kjxdhp":["T403"],"1t65jrh":["T403"],"1yfv5hw":["T403"],"11f60zf":["T404","T405"],"1a6jm2n":["T404","T405"],"14atl2u":["T404","T405"],"1altasw":["T404","T405"],"xv3idm":["T404","T405"],"1yca6po":["T406","T407"],"10w9zqs":["T406","T407"],"jfhvr6":["T406","T407"],"lh9b24":["T406","T407"],"a6htf1":["T408","T409","T410"],"ekflyd":["T408","T409","T410"],"48a0x":["T408","T409","T410"],"1nyajs8":["T408","T409","T410"],"1m0dkdz":["T408","T409","T410"],"rvtjav":["T432"],"b46sgf":["T432"],"ts167v":["T432"],"h4qbey":["T432"],"1kg9mqt":["T432"],"15w5vz9":["T433","T434"],"17k6rcd":["T433","T434"],"c7rhqx":["T433","T434"],"vzvjkg":["T433","T434"],"15ludbj":["T433","T434"],"cy3y6g":["T435","T605","T606"],"ddumqk":["T435"],"1asihck":["T435","T605","T606"],"8feq51":["T436"],"g9i8zl":["T436"],"wjg70j":["T436","T671","T672","T673"],"kryhne":["T437"],"1580t8a":["T437"],"1yvbqhm":["T437"],"18vpi7t":["T438"],"otambx":["T438"],"k3hxqv":["T438"],"babqin":["T439","T440"],"a5yp1j":["T439","T440"],"tgblr7":["T439","T440"],"l594aq":["T439","T440"],"14myr65":["T439","T440"],"zj6znx":["T441","T442","T443"],"qxu8n9":["T441","T442","T443"],"1dsu7kx":["T441","T442","T443"],"xkkmko":["T441","T442","T443"],"dylbmf":["T441","T442","T443"],"1eajv43":["T444","T445"],"oy6xt7":["T444","T445"],"1irmixr":["T444","T445"],"1axf0mu":["T444","T445"],"1qyig2h":["T444","T445"],"ememnc":["T446","T447"],"16x9ik0":["T446","T447"],"vsj2gk":["T446","T447"],"13nfnkf":["T446","T447"],"120dh6w":["T446","T447"],"1lk23ld":["T448","T449"],"1we2b49":["T448","T449"],"1l8c059":["T448","T449"],"14ferrw":["T448","T449"],"twt6kj":["T448","T449"],"gloj9i":["T450","T668","T669","T670"],"65bbu6":["T450"],"tzy1iy":["T450","T668","T669","T670"],"7ms299":["T450"],"cnq8sa":["T450","T668","T669","T670"],"18mk1up":["T568","T569"],"1ec8bwd":["T559","T560","T588","T589","T590"],"1nhhz2t":["T559","T560","T588","T589","T590"],"1rsfvpt":["T559","T560","T588","T589","T590"],"hry0s8":["T559","T560","T588","T589","T590"],"1mabgdj":["T559","T560","T588","T589","T590"],"bqh5u6":["T599","T600"],"elpg85":["T599","T600"],"1o5l2m5":["T599","T600"],"1ee93ah":["T662","T663","T664","T665"],"1gmpiiq":["T662","T663","T664","T665"],"jhuvgi":["T662","T663","T664","T665"],"1isw2as":["TIA-S756"],"18blmqp":["TIA-S757"],"1vlwd0l":["TIA-S757"],"1yl5my1":["TIA-S757"],"dmw35c":["TIA-S758"],"1ox6u0c":["TIA-S758"],"10za8q8":["TIA-S758"],"1hu3k70":["TIA-S759"],"yfwtik":["TIA-S759"],"gh3h2o":["TIA-S760"],"t9k5gs":["TIA-S760"],"1uxzqsw":["TIA-S760"],"ehe4u4":["TIA-S761"],"121yx0":["TIA-S761"],"1q4679g":["TIA-S761"],"plk67p":["TIA-S761"],"1xbnlmy":["TIA-S761"],"kip4fa":["TIA-S766"],"olxhou":["TIA-S766"],"t8y7mi":["TIA-S766"],"1u7p1vx":["TIA-S766"],"1owdzwv":["TIA-S766"],"pwml6":["TIA-S766"],"1wvfj3m":["TIA-S770","TIA-S771","TIA-S772"],"17pqp0a":["TIA-S770","TIA-S771","TIA-S772"],"5lb026":["TIA-S770","TIA-S771","TIA-S772"],"o2rlzd":["TIA-S770","TIA-S771","TIA-S772"],"x797su":["TIA-S770","TIA-S771","TIA-S772"],"18rrsy5":["TIA-S775","TIA-S776"],"gt8r2d":["TIA-S775","TIA-S776"],"v9ox7l":["TIA-S775","TIA-S776"],"mzsio8":["TIA-S775","TIA-S776"],"1j0otav":["TIA-S775","TIA-S776"],"1o7sojc":["TIA-S777","TIA-S778"],"oueckg":["TIA-S777","TIA-S778"],"l1u2is":["TIA-S777","TIA-S778"],"vqxaan":["TIA-S777","TIA-S778"],"1td8wfs":["TIA-S777","TIA-S778"],"16a2nqf":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"flqf5b":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"cu6lij":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"t64mwn":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"2uw4dt":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"1t13hrl":["TIA-S804"],"gc0i4p":["TIA-S804"],"1u5rjx":["TIA-S804"],"3gbeho":["TIA-S804"],"ynnern":["TIA-S804"],"wuqulu":["TIA-S805"],"7p20ii":["TIA-S805"],"166iosu":["TIA-S805"],"96ozk9":["TIA-S805"],"1yfa9by":["TIA-S805"],"1dwo2sb":["TIA-S806","TIA-S807"],"p0wbgh":["TIA-S806","TIA-S807"],"jocx1t":["TIA-S806","TIA-S807"],"1lmmgk3":["TIA-S806","TIA-S807"],"yqyfrz":["TIA-S812","TIA-S813"],"l103zb":["TIA-S812","TIA-S813"],"8pvncz":["TIA-S812","TIA-S813"],"136kr6q":["TIA-S812","TIA-S813"],"4t70kt":["TIA-S812","TIA-S813"],"1o4ezcp":["TIA-S814","TIA-S815"],"1xkdklp":["TIA-S814","TIA-S815"],"1q93w9j":["TIA-S814","TIA-S815"],"1wkvia7":["TIA-S816","TIA-S817"],"1fhgrhz":["TIA-S816","TIA-S817"],"1y72q9f":["TIA-S816","TIA-S817"],"26f7iq":["TIA-S816","TIA-S817"],"mum6wt":["TIA-S816","TIA-S817"],"1vfquo3":["TIA-S818","TIA-S819"],"1xsi2az":["TIA-S818","TIA-S819"],"fr7zz3":["TIA-S818","TIA-S819"],"tzysfq":["TIA-S818","TIA-S819"],"1wamlp5":["TIA-S818","TIA-S819"],"agf3sp":["TIA-S838","TIA-S839","TIA-S840"],"1aqgcdt":["TIA-S838","TIA-S839","TIA-S840"],"g6up83":["TIA-S838","TIA-S839","TIA-S840"],"lkgj8v":["TIA-S838","TIA-S839","TIA-S840"],"x66l5l":["TIA-S838","TIA-S839","TIA-S840"],"l69oh6":["TIA-S841","TIA-S842","TIA-S843"],"1g9u3ge":["TIA-S841","TIA-S842","TIA-S843"],"1j06pe":["TIA-S841","TIA-S842","TIA-S843"],"1namya0":["TIA-S841","TIA-S842","TIA-S843"],"129gpha":["TIA-S841","TIA-S842","TIA-S843"],"medk3s":["TIA-S841","TIA-S842","TIA-S843"],"1i6bua5":["TIA-S844","TIA-S845","TIA-S846"],"19lxtmt":["TIA-S844","TIA-S845","TIA-S846"],"5hxext":["TIA-S844","TIA-S845","TIA-S846"],"151gifc":["TIA-S844","TIA-S845","TIA-S846"],"1372oev":["TIA-S844","TIA-S845","TIA-S846"],"1nsu545":["TIA-S847"],"1h4ei0h":["TIA-S847"],"1w4jnwz":["TIA-S847"],"19kcc9q":["TIA-S848","TIA-S849"],"1bozfo5":["TIA-S848","TIA-S849"],"drk9il":["TIA-S848","TIA-S849"],"hiyala":["TIA-S895"],"jncjkl":["TIA-S895"],"1y53xgt":["TIA-S895"],"953h7n":["S947","S949"],"sn47yj":["S947","S949"],"1urow1r":["S947","S949"],"soyvdi":["S947","S949"],"xm5nkh":["S947","S948","S949","S950","TIA-S903","TIA-S904"],"1ryen21":["S947","S949"],"2gexuo":["S948","S950"],"1xoebc":["S948","S950"],"1m4vfsc":["S948","S950"],"t0wuon":["S948","S950"],"16lkyhs":["S948","S950"],"1pmwlbh":["S951","S952"],"1ifayat":["S951","S952"],"syb7up":["S951","S952"],"vs1v8o":["S951","S952"],"fl45yv":["S951","S952"],"jgzm37":["S975","S976"],"m1dt97":["S975","S976"],"5em3hr":["S975","S976"],"1c85ypy":["S975","S976"],"1c3en2h":["S975","S976"],"eo6yu0":["T223","T224"],"1dyzgtv":["T223","T224"],"v2d5zv":["T223","T224"],"1sk1d9b":["T223","T224"],"aqnktf":["T223","T224"],"dfi4ul":["T223","T224"],"r3yk09":["T225","T226","T227","T228"],"jaoz1d":["T225","T226","T227","T228"],"1le85n8":["T225","T226","T227","T228"],"w859wi":["T225","T226","T227","T228"],"rwfyxo":["T225","T226","T227","T228"],"f4tulz":["T229","T230"],"w88le7":["T229","T230"],"1itemm3":["T229","T230"],"jpdx1m":["T229","T230"],"16cslgl":["T229","T230"],"pk5saz":["T231"],"9j5nz7":["T231"],"1mkoi9z":["T231"],"o5u7ri":["T231"],"927rj5":["T231"],"10xenf9":["T232"],"vorabh":["T232"],"i22xop":["T232"],"1v4a48w":["T232"],"1xlex1b":["T232"],"8n9ngd":["T233","T234","T235"],"1gq9jpx":["T233","T234","T235"],"1dkcykx":["T233","T234","T235"],"1254oxk":["T233","T234","T235"],"d1759j":["T233","T234","T235"],"w4ii5v":["T236"],"sxt4cb":["T236"],"npawgf":["T236"],"16h79ra":["T236"],"87obqh":["T236"],"18fzwel":["T237","T238"],"c9yg05":["T237","T238"],"1skik69":["T237","T238"],"irb5e0":["T237","T238"],"ms6ggn":["T237","T238"],"1dlmg8l":["T239","T240","T241"],"f7vbq5":["T239","T240","T241"],"3tgz55":["T239","T240","T241"],"1imvof4":["T239","T240","T241"],"g6144f":["T239","T240","T241"],"rqv8wn":["T264","T265","T266"],"uevbe7":["T264","T265","T266"],"1onjc63":["T264","T265","T266"],"usv1be":["T264","T265","T266"],"4livet":["T264","T265","T266"],"1y8jwbl":["T267","T268"],"19kbygl":["T267","T268"],"hl5zhr":["T267","T268"],"bdai3":["T269","T270","T271"],"18h788z":["T269","T270","T271"],"1wo66cn":["T269","T270","T271"],"z1rhwu":["T269","T270","T271"],"1q7z8ap":["T269","T270","T271"],"1omqofe":["T272","T273"],"1j8hd9m":["T272","T273"],"q2ryga":["T272","T273"],"pj0hmj":["T277","T278","T279"],"sppvg3":["T277","T278","T279"],"1xedebb":["T277","T278","T279"],"153jqgu":["T277","T278","T279"],"3p275d":["T277","T278","T279"],"4c1noh":["T280","T281"],"hdo3tl":["T280","T281"],"ptbyr1":["T280","T281"],"edvljg":["T280","T281"],"zrf3vr":["T465","T466"],"1h65w8f":["T465","T466"],"1gcnyqd":["T465","T466"],"1k7xefh":["T465","T466"],"17v0f67":["T465","T466"],"12liqyp":["T467","T468","T469"],"1wkdxsj":["T467","T468","T469"],"1i27cpb":["T467","T468","T469"],"12nvsjd":["T467","T468","T469"],"kastu9":["T467","T468","T469"],"1x6a3a1":["T467","T468","T469"],"1pgjszt":["T467","T468","T469"],"hh1rpc":["T467","T468","T469"],"1x36kuh":["T470","T471","T472"],"1w9pzxd":["T470","T471","T472"],"ct59t9":["T470","T471","T472"],"1ve5xhx":["T470","T471","T472"],"4z4vlz":["T470","T471","T472"],"1cgi1vq":["T473","T474","T475"],"1l4u1zw":["T473","T474","T475"],"1r7neoq":["T473","T474","T475"],"1d4mn44":["T473","T474","T475"],"18ww13f":["T476","T477","T478","T479"],"183ysjn":["T476","T477","T478","T479"],"qeca8f":["T476","T477","T478","T479"],"1u9mks3":["T476","T477","T478","T479"],"uqw1h9":["T476","T477","T478","T479"],"1oa6bfk":["T480","T481","T482","T483"],"1stv75k":["T480","T481","T482","T483"],"1l5hf7c":["T480","T481","T482","T483"],"17y9vs9":["T480","T481","T482","T483"],"h78g1f":["T480","T481","T482","T483"],"qpkiuz":["T480","T481","T482","T483"],"jj7m33":["T480","T481","T482","T483"],"1s3p9t2":["T480","T481","T482","T483"],"4sqdhv":["T484"],"1av44kb":["T484"],"zu6vsf":["T484"],"1sdvsjq":["T484"],"on2oi1":["T484"],"1mvk9a6":["T485","T486"],"ec7hy":["T485","T486"],"1rrt0s6":["T485","T486"],"15ozpnv":["T485","T486"],"14wurx":["T509","T510"],"1up1p5":["T509","T510"],"soabc5":["T509","T510"],"163aikv":["T511","T512"],"1bzox2t":["T511","T512"],"1uzfraf":["T511","T512"],"kbrlwb":["T511","T512"],"crcpth":["T511","T512"],"11bzn53":["T513"],"1j40azj":["T513"],"kmnmej":["T513"],"lddz0a":["T513"],"1nlofud":["T513","T657","T658"],"1t92c70":["T513"],"1fapsjo":["T513"],"158ek90":["T513"],"ssuxcy":["T514","T515"],"1502cwi":["T514","T515"],"c0hts9":["T514","T515"],"icaus5":["T516","T517","T518"],"qy5m69":["T516","T517","T518"],"1xu8s1v":["T516","T517","T518"],"dv8kn7":["T519","T520"],"1xdyxnh":["T521","T522"],"dtj0lh":["T521","T522"],"1sgozvf":["T521","T522"],"1hl4jwn":["T521","T522"],"i7k275":["T521","T522"],"hlo4wf":["T523","T524","T525"],"1d7o9if":["T523","T524","T525"],"8sy7sx":["T523","T524","T525"],"qj2lld":["T526","T527","T528"],"k18kq1":["T526","T527","T528"],"10ctqjh":["T526","T527","T528"],"12oh18c":["T526","T527","T528"],"1vvfopv":["T526","T527","T528"],"14h9d6v":["T553","T554"],"wq8tf7":["T553","T554"],"ynhpmg":["T553","T554"],"1vy6rlf":["T553","T554"],"zunr4r":["T555","T556"],"4lsiyb":["T555","T556"],"1j4kmwn":["T557","T558"],"dggsrz":["T561","T562"],"9y85uf":["T561","T562"],"yxnaxf":["T561","T562"],"q9cusy":["T561","T562"],"12zsp7h":["T561","T562"],"1jvt2co":["T563","T564"],"1qm9ru8":["T563","T564"],"1w9qq0k":["T563","T564"],"1j2q3v3":["T563","T564"],"1yd32dv":["T563","T564"],"170yeyw":["T563","T564"],"10ujztb":["T565"],"6aoa7":["T565"],"1lr7kk7":["T565"],"1yf1237":["T565"],"1j7jvea":["T565"],"loqvrx":["T565"],"8exvc3":["T566","T567"],"rwym2z":["T566","T567"],"183qrzz":["T566","T567"],"17fxufq":["T566","T567"],"15e6erd":["T566","T567"],"vthfth":["T570","T571"],"8mkdkt":["T570","T571"],"cgbwi1":["T570","T571"],"kfw2f4":["T570","T571"],"14udr0f":["T570","T571"],"1gubtvt":["T572","T573","T574","T575"],"1b5sish":["T572","T573","T574","T575"],"14ziwbz":["T572","T573","T574","T575","T601","T602","T603","T604"],"1s5civn":["T572","T573","T574","T575","T601","T602","T603","T604"],"1i44g2l":["T572","T573","T574","T575","T601","T602","T603","T604"],"1qbb2ln":["T572","T573","T574","T575"],"1aucaua":["TIA-S856"],"1tufziu":["TIA-S856"],"1l695cv":["TIA-S857"],"vu2agr":["TIA-S857"],"1298e4w":["TIA-S858"],"1inerw":["TIA-S858"],"jva6fk":["TIA-S858"],"ynoqr1":["TIA-S860"],"1osjezp":["TIA-S860"],"1pd8poh":["TIA-S860"],"g9ebqg":["TIA-S860"],"gwd22f":["TIA-S860"],"1jbjskt":["TIA-S861"],"56o3ad":["TIA-S861"],"29lw5d":["TIA-S861"],"1xveh9k":["TIA-S861"],"1wyxfb":["TIA-S861"],"13flipj":["TIA-S862","TIA-S863"],"1alxjm7":["TIA-S862","TIA-S863"],"12rd22j":["TIA-S862","TIA-S863"],"ec0dai":["TIA-S862","TIA-S863"],"ih6nol":["TIA-S862","TIA-S863"],"1lj5j0n":["TIA-S864","TIA-S865"],"1i0ir7j":["TIA-S864","TIA-S865"],"1ie6s4p":["TIA-S864","TIA-S865"],"1jqm2w9":["TIA-S866"],"2udu3h":["TIA-S866"],"1x3gyo7":["TIA-S866"],"109jeey":["TIA-S868","TIA-S869"],"67mq6q":["TIA-S868","TIA-S869"],"1pwlq8m":["TIA-S868","TIA-S869"],"8qety9":["TIA-S868","TIA-S869"],"198v6fa":["TIA-S868","TIA-S869"],"1x1en39":["TIA-S870","TIA-S871"],"35trql":["TIA-S870","TIA-S871"],"ai3w7t":["TIA-S870","TIA-S871"],"1k6lmog":["TIA-S870","TIA-S871"],"1dx563z":["TIA-S870","TIA-S871"],"1pajd9z":["TIA-S873"],"j1y7wv":["TIA-S873"],"nv4ot5":["TIA-S873"],"1gwz4f9":["TIA-S874"],"gzselp":["TIA-S874"],"ondlll":["TIA-S874"],"1oxljo0":["TIA-S874"],"yas8hb":["TIA-S874"],"abjdq5":["TIA-S877"],"1lfi1n9":["TIA-S877"],"l1ck0h":["TIA-S877"],"1dxanw8":["TIA-S877"],"v8swbr":["TIA-S877"],"1gi7nkz":["TIA-S898","TIA-S899"],"1083s8z":["TIA-S898","TIA-S899"],"vcwnlx":["TIA-S898","TIA-S899"],"v1onyz":["TIA-S903","TIA-S904"],"yvtpcj":["TIA-S903","TIA-S904"],"p7l2xj":["TIA-S903","TIA-S904"],"1l07xcu":["TIA-S903","TIA-S904"],"8vbh7":["TIA-S905","TIA-S906"],"1mehg8r":["TIA-S905","TIA-S906"],"4d8fl9":["TIA-S905","TIA-S906"],"9wjmu3":["TIA-S921","TIA-S922","TIA-S923"],"107wki7":["TIA-S921","TIA-S922","TIA-S923"],"7227n7":["TIA-S921","TIA-S922","TIA-S923"],"1c7fvoz":["TIA-S924","TIA-S925","TIA-S926"],"1s35gkn":["TIA-S924","TIA-S925","TIA-S926"],"7nltej":["TIA-S924","TIA-S925","TIA-S926"],"vay88f":["TIA-S927"],"1gyafev":["TIA-S927"],"1pbdx41":["TIA-S927"],"2wcdqv":["TIA-S934"],"z1948f":["TIA-S934"],"iyx5wb":["TIA-S934"],"1lspmi2":["TIA-S934"],"1e13e4l":["TIA-S934"],"1ud1dvn":["TIA-S935","TIA-S936","TIA-S937"],"soh0tn":["TIA-S935","TIA-S936","TIA-S937"],"b8qwqe":["TIA-S935","TIA-S936","TIA-S937"],"1tg6qs9":["TIA-S935","TIA-S936","TIA-S937"],"1hjuqfz":["TIA-S938"],"10y3aqv":["TIA-S938"],"n26iv7":["TIA-S938"],"1qu4336":["TIA-S938"],"1b0y08d":["TIA-S938"],"pgcx34":["T591","T592","T593"],"q2qu63":["T591","T592","T593"],"1xuf99d":["T591","T592","T593"],"1pkulr7":["T591","T592","T593"],"1s0su7z":["T594","T595"],"7n7w9t":["T594","T595"],"9ynae2":["T594","T595"],"lfkecp":["T594","T595"],"qw65wx":["T596","T597","T598"],"1mp9wfx":["T596","T597","T598"],"d5g08z":["T596","T597","T598"],"1eoadgp":["T601","T602","T603","T604"],"1qvy0ml":["T605","T606"],"ef6omb":["T618"],"17m3f9p":["T618"],"1452cv7":["T618"],"a8mn96":["T618"],"a5ph6y":["T618"],"q7hky9":["T619","T620","T621"],"8v99d5":["T619","T620","T621"],"5177ob":["T619","T620","T621"],"1ozy8jr":["T619","T620","T621"],"6tx9gh":["T619","T620","T621"],"f1h74n":["T623","T624"],"1x0f6qj":["T623","T624"],"15b35l1":["T623","T624"],"a9bt3d":["T625","T626"],"mmf8qo":["T625","T626"],"1gg91ib":["T625","T626"],"yrpigc":["T627","T628","T629","T630"],"y62uu8":["T627","T628","T629","T630"],"1viqsjo":["T627","T628","T629","T630"],"ilmcd9":["T627","T628","T629","T630"],"1p37bw9":["T631","T632"],"1t19hxh":["T631","T632"],"wr9wff":["T631","T632"],"1l2jru6":["T655","T656"],"yk7b4u":["T655","T656"],"13ysfl3":["T655","T656"],"1a5h3mj":["T655","T656"],"14axvhx":["T655","T656"],"avpqhd":["T657","T658"],"n2dikw":["T659"],"1cswrkx":["T659"],"1yb17hi":["T659"],"1cq1dq8":["T659"],"upgbju":["T659"],"1evqog3":["T660","T661"],"3wtezf":["T660","T661"],"yaomh7":["T660","T661"],"1jy1ion":["T660","T661"],"1j6y4nl":["T660","T661"],"7tk3vx":["T667"],"rc0cuj":["T667"],"e97m0l":["T667"],"1ok5y4q":["T671","T672","T673"],"l7qx2e":["T671","T672","T673"],"13ug7au":["T671","T672","T673"],"1y3dm6l":["T572","T573","T574","T575"],"lwhl5x":["T572","T573","T574","T575"],"1s6fpd1":["T572","T573","T574","T575"],"1oddod":["T572","T573","T574","T575"],"1rqq99t":["N260134"],"1jiiz8l":["N260134"],"18vbr7x":["N260134"],"1sjaso7":["N260140","N260141"],"r2h0vx":["N260140","N260141"],"zcir31":["N260140","N260141"],"bj64x1":["N260140","N260141"],"gz5y0n":["N260140","N260141"],"1k2y2s9":["N260161","N260162"],"1aqoug5":["N260161","N260162"],"6ffb2t":["N260161","N260162"],"1xq8833":["N260161","N260162"],"g36oub":["N260180","N260181","N260182"],"1gtr7mn":["N260180","N260181","N260182"],"1eztoex":["N260180","N260181","N260182"],"17kc2h7":["N260186"],"nya8zf":["N260186"],"7plca9":["N260186"],"11bepum":["S978"],"1jtepl6":["S978"],"rjrkrv":["S979"],"qbvg0g":["S979"],"1wl78mo":["S979"],"153tt6e":["S979"],"10172cz":["S979"],"1va8dgo":["S979"],"jdc39a":["S979"],"u8pb1m":["S982"],"1sqzcnl":["S982"],"1i69qz3":["S982"],"1w2g1y1":["S982"],"1hql5gd":["S982"],"v7h69g":["T340","T341"],"12j2t9g":["T340","T341"],"j8ttkj":["T340","T341"],"1er6cdr":["T340","T341"],"1f7g21l":["T340","T341"],"w6rh83":["T342","T343","T344"],"16fqdm3":["T342","T343","T344"],"40kqx8":["T342","T343","T344"],"1jki1yi":["T342","T343","T344"],"m7s6no":["T342","T343","T344"],"1pmb22g":["T350"],"nuyew":["T350"],"153yeh8":["T351"],"10i3dlo":["T351"],"16ouqop":["T352"],"kxbo55":["T352"],"124w1cb":["T352"],"l0e4rr":["T353"],"j7sd9r":["T353"],"115uo7b":["T353"],"108bgdh":["T354"],"r4bb65":["T354"]};
// Customer-facing color and size options only; private supplier names and costs are not stored here.
// Hashed contiguous substrings of confirmed supplier aliases (minimum 2 characters).
const TIARA_NAME_PARTIAL_INDEX = {"jr53kb":["N260111"],"vld11p":["N260111"],"doasmb":["N260111"],"1b436n7":["N260111"],"tvax8t":["N260111"],"b3310t":["N260111","N260134","S662","S737","S738","S745","S746","S747","S748","S749","S750","S751","S752","S753","S754","S755","T078","T079","T080","T081","T114","T115","T116","T141","T142","T151","T183","T184","T185","T326","T327","T509","T510","TIA-S757","TIA-S758","TIA-S760","TIA-S841","TIA-S842","TIA-S843","TIA-S858","TIA-S861","TIA-S921","TIA-S922","TIA-S923","TIA-S924","TIA-S925","TIA-S926"],"8tjo3h":["N260116","N260119"],"j8zlq3":["N260116","N260119"],"h4c3k5":["N260116","N260119"],"b7j4yn":["N260116","N260119"],"rwvwy9":["N260116","N260119"],"ixy0lb":["N260116","N260119"],"7b465p":["N260116","N260119"],"2g6c77":["N260116","N260119"],"b2hh15":["N260116","N260119"],"fta107":["N260116","N260119"],"16o0gux":["N260116","N260119"],"1qhi33x":["N260116","N260119","T190","T191","T229","T230","T340","T341"],"1i6hkav":["N260116","N260119"],"x7n3e1":["N260116","N260119"],"2zdixz":["N260116","N260119"],"2bszoh":["N260116","N260119"],"1srz373":["N260116","N260119"],"8izz7l":["N260116","N260119"],"1vcif69":["N260116","N260119","N260140","N260141","S978","T511","T512"],"hd427z":["N260116","N260119","N260140","N260141","S978","T511","T512"],"cefwwl":["N260116","N260119","N260140","N260141","S978","T511","T512"],"1b6k77h":["N260118"],"1i1r3k3":["N260118"],"hra7ou":["N260118"],"v6sltp":["N260118"],"pefnt7":["N260118"],"7tcni8":["N260118"],"43i84o":["N260118"],"128minx":["N260118"],"16ge4vg":["N260118"],"1l59btj":["N260118"],"gz37w9":["N260118"],"huekfq":["N260118"],"138oh56":["N260118"],"tibswm":["N260118"],"iqr985":["N260118"],"1fgrnw3":["N260118"],"1wlvmug":["N260118"],"4po9kg":["N260118"],"4ugbm7":["N260118","S979","S981","S982","T040","T041","T042","T189","T223","T224","T313","T314","T318","T519","T520","T599","T600","T657","T658"],"p3ar41":["N260118","S979","S981","S982","T040","T041","T042","T189","T223","T224","T313","T314","T318","T519","T520","T599","T600","T657","T658"],"1rpxw72":["N260118","S979","S982","T223","T224","T313","T314","T318","T599","T600"],"3ouiuq":["N260118","S979","S982","T223","T224","T313","T314","T318","T599","T600"],"1ntrmh4":["N260118","S979","S981","S982","T040","T041","T042","T189","T223","T224","T313","T314","T318","T519","T520","T599","T600","T657","T658"],"dprjll":["N260118","S979","S982","T223","T224","T313","T314","T318","T599","T600"],"4yyfdf":["N260118","S979","S982","T223","T224","T313","T314","T318","T599","T600"],"1urqdlk":["N260118","S979","S982","T223","T224","T313","T314","T318","T599","T600"],"1e8r6ao":["N260118","S979","S982","T223","T224","T313","T314","T318","T599","T600"],"1ture0m":["N260118","S973","S974","S979","S982","T200","T201","T202","T203","T204","T205","T223","T224","T313","T314","T318","T328","T329","T365","T366","T367","T371","T372","T373","T591","T592","T593","T599","T600","T662","T663","T664","T665","TIA-S848","TIA-S849","TIA-S895"],"sn2uvp":["N260119"],"17kp6zr":["N260119"],"1p27wx":["N260119"],"1pobh6o":["N260119"],"pwbpcx":["N260119","T026","T027"],"grzjnb":["N260119","T026","T027"],"62lno2":["N260119"],"f6ckn5":["N260119","T026","T027"],"tp3lkg":["N260119"],"11sdny":["N260119"],"shftad":["N260150","N260151","N260152","N260153"],"1q3i0m7":["N260150","N260151","N260152","N260153"],"hhnjqi":["N260150","N260151","N260152","N260153"],"zwzxfp":["N260150","N260151","N260152","N260153"],"ghbb8c":["N260150","N260151","N260152","N260153"],"13cs416":["N260150","N260151","N260152","N260153"],"1d37e7l":["N260218"],"jsu61r":["N260218"],"1g4zro9":["N260218"],"1qsmqbn":["N260218"],"1hjw0ip":["N260218"],"16uvy4h":["N260218","S743","S744"],"aacuh3":["N260218"],"1tmoftp":["N260218"],"1yv65rz":["N260218"],"17huiod":["N260218","S711","S712","T141","T142","T353"],"12ipiqn":["N260218","S711","S712","T353"],"dnim79":["N260218","S711","S712","T353"],"1rnzekp":["N260218","S711","S712","T353"],"t9r7kz":["N260218","S711","S712","T353"],"29pplp":["N260218","S663","S664","S711","S712","S739","S740","S741","S742","S743","S744","T040","T041","T042","T120","T121","T143","T144","T145","T146","T188","T192","T193","T194","T206","T207","T225","T226","T227","T228","T311","T316","T317","T319","T320","T321","T323","T324","T325","T330","T331","T332","T333","T334","T337","T338","T339","T340","T341","T342","T343","T344","T350","T351","T353","T354","T395","T396","T397","T398","T399","T400","T401","T402","T465","T466","T470","T471","T472","T476","T477","T478","T479","T514","T515","T521","T522","T555","T556","T563","T564","T566","T567","T572","T573","T574","T575","T618","T619","T620","T621","T655","T656","T660","T661","TIA-S759","TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803","TIA-S838","TIA-S839","TIA-S840"],"1c4iwh5":["N260218"],"oh4v1z":["N260218"],"1cyml9l":["N260218"],"pknl8j":["N260218"],"fu9249":["N260218"],"1xllh9j":["N260218"],"jidp":["N260218"],"ivvj79":["N260134","N260140","N260141","N260218","N260222","N260224","S662","S663","S664","S737","S738","S739","S740","S741","S742","S743","S744","S745","S746","S747","S748","S749","S750","S751","S752","S753","S754","S755","S982","T026","T027","T040","T041","T042","T043","T044","T045","T046","T047","T048","T049","T052","T053","T054","T078","T079","T080","T081","T114","T115","T116","T120","T121","T141","T142","T143","T144","T145","T146","T147","T148","T149","T150","T179","T180","T183","T184","T185","T223","T224","T225","T226","T227","T228","T316","T317","T319","T320","T321","T323","T324","T325","T326","T327","T330","T331","T332","T333","T334","T337","T338","T339","T340","T341","T342","T343","T344","T352","T392","T393","T394","T395","T396","T397","T398","T399","T400","T401","T402","T404","T405","T406","T407","T465","T466","T467","T468","T469","T470","T471","T472","T473","T474","T475","T476","T477","T478","T479","T511","T512","T521","T522","T572","T573","T574","T575","T601","T602","T603","T604","T619","T620","T621","T655","T656","T659","T660","T661","TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803","TIA-S806","TIA-S807","TIA-S838","TIA-S839","TIA-S840","TIA-S841","TIA-S842","TIA-S843"],"vz3x9z":["N260134","N260140","N260141","N260218","N260222","N260224","S662","S663","S664","S737","S738","S739","S740","S741","S742","S743","S744","S745","S746","S747","S748","S749","S750","S751","S752","S753","S754","S755","S982","T026","T027","T040","T041","T042","T043","T044","T045","T046","T047","T048","T049","T052","T053","T054","T078","T079","T080","T081","T114","T115","T116","T120","T121","T141","T142","T143","T144","T145","T146","T147","T148","T149","T150","T179","T180","T183","T184","T185","T223","T224","T225","T226","T227","T228","T316","T317","T319","T320","T321","T323","T324","T325","T326","T327","T330","T331","T332","T333","T334","T337","T338","T339","T340","T341","T342","T343","T344","T352","T392","T393","T394","T395","T396","T397","T398","T399","T400","T401","T402","T404","T405","T406","T407","T465","T466","T467","T468","T469","T470","T471","T472","T473","T474","T475","T476","T477","T478","T479","T511","T512","T521","T522","T572","T573","T574","T575","T601","T602","T603","T604","T619","T620","T621","T655","T656","T659","T660","T661","TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803","TIA-S806","TIA-S807","TIA-S838","TIA-S839","TIA-S840","TIA-S841","TIA-S842","TIA-S843"],"o781e9":["N260134","N260140","N260141","N260218","N260222","N260224","S662","S663","S664","S737","S738","S739","S740","S741","S742","S743","S744","S745","S746","S747","S748","S749","S750","S751","S752","S753","S754","S755","S982","T026","T027","T040","T041","T042","T043","T044","T045","T046","T047","T048","T049","T052","T053","T054","T078","T079","T080","T081","T114","T115","T116","T120","T121","T141","T142","T143","T144","T145","T146","T147","T148","T149","T150","T179","T180","T183","T184","T185","T223","T224","T225","T226","T227","T228","T316","T317","T319","T320","T321","T323","T324","T325","T326","T327","T330","T331","T332","T333","T334","T337","T338","T339","T340","T341","T342","T343","T344","T352","T392","T393","T394","T395","T396","T397","T398","T399","T400","T401","T402","T404","T405","T406","T407","T465","T466","T467","T468","T469","T470","T471","T472","T473","T474","T475","T476","T477","T478","T479","T511","T512","T521","T522","T572","T573","T574","T575","T601","T602","T603","T604","T619","T620","T621","T655","T656","T659","T660","T661","TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803","TIA-S806","TIA-S807","TIA-S838","TIA-S839","TIA-S840","TIA-S841","TIA-S842","TIA-S843"],"mud8fh":["N260134","N260222"],"1bvzohv":["N260134","N260222"],"7mintx":["N260134","N260222"],"15ik0j":["N260134","N260222"],"1vvx0mp":["N260134","N260222"],"1b2uot1":["N260134","N260222"],"1l46nqb":["N260134","N260222"],"n7syit":["N260134","N260222"],"eo72yv":["N260134","N260222"],"xmt5fx":["N260134","N260222","S750","S751","T465","T466"],"1xq4n7v":["N260134","N260222","S750","S751","T465","T466"],"1k399ah":["N260134","N260222","S750","S751","T465","T466"],"1hjqvv5":["N260224"],"1a4ekpb":["N260224"],"1b39w69":["N260224"],"1dmvihr":["N260224"],"o4vgwx":["N260224"],"1jo88ez":["N260224"],"txtmw9":["N260224"],"y4bew7":["N260224"],"6simux":["N260224"],"s8phpj":["N260224"],"1776bgt":["N260224"],"g6mrs5":["N260140","N260141","N260224","S752","S753","S754","S755","TIA-S760","TIA-S838","TIA-S839","TIA-S840"],"nj1clv":["N260224","TIA-S838","TIA-S839","TIA-S840"],"weq7dh":["N260224","TIA-S838","TIA-S839","TIA-S840"],"l2ps47":["N260224","TIA-S838","TIA-S839","TIA-S840"],"1m1l03p":["N260224","TIA-S838","TIA-S839","TIA-S840"],"vl3ncj":["N260224","TIA-S838","TIA-S839","TIA-S840"],"zeyxap":["N260224","TIA-S838","TIA-S839","TIA-S840"],"195l3xh":["S662"],"1kdw257":["S662"],"1etrobh":["S662"],"1yq5u9f":["S662"],"t4afnx":["S662"],"3z4luj":["S662"],"wr00px":["S662"],"16ndwvx":["S662"],"1g5tntf":["S662"],"sih3ot":["S662"],"1lf8egb":["S662"],"pxrii1":["S662"],"17y7pe3":["S662"],"2xpkzh":["S662"],"usydjz":["S662"],"2vo5xp":["S662"],"hbuzez":["S662"],"1iau421":["S662"],"hmbja5":["S663","S664"],"19faafr":["S663","S664"],"o2cnyl":["S663","S664"],"yzk4a7":["S663","S664"],"3lr5x1":["S663","S664"],"1uq7dtz":["S663","S664"],"5kl9f1":["S663","S664"],"agm291":["S663","S664"],"1fb5duv":["S663","S664"],"1txx4qp":["S663","S664"],"152hamh":["S663","S664"],"1c8jc5z":["S663","S664"],"qn2myx":["S663","S664"],"15mbug3":["S663","S664"],"or3izb":["S663","S664"],"1qlq3nt":["S663","S664"],"7v5s7r":["S663","S664"],"mao8sd":["S663","S664"],"733obn":["S663","S664"],"g33ocl":["S663","S664"],"10mfb":["S663","S664"],"1btyndh":["S665","S667","S668","S669"],"n6a3c3":["S665","S667","S668","S669"],"csjutl":["S665","S667","S668","S669"],"12h16zz":["S665","S667","S668","S669"],"mnqixd":["S665","S667","S668","S669"],"1k4jutx":["S665","S667","S668","S669"],"we22n3":["S665","S667","S668","S669"],"1act3kp":["S665","S667","S668","S669"],"1yc9c1z":["S665","S667","S668","S669"],"1m2e72x":["S665","S667","S668","S669"],"1nkh43j":["S665","S667","S668","S669"],"mwe0qp":["S665","S667","S668","S669"],"v9yxxl":["N260161","N260162","N260180","N260181","N260182","N260186","S665","S667","S668","S669","S676","S677","S678","S679","S680","S681","S682","S703","S704","S705","S706","S707","S708","S711","S712","S713","S714","S715","S716","S717","S718","S947","S948","S949","S950","S951","S952","S975","S976","S983","S985","S986","S987","S989","SEP09-S982","T018","T019","T020","T024","T025","T051","T070","T071","T072","T073","T074","T075","T076","T077","T083","T084","T085","T105","T106","T107","T111","T112","T113","T117-ALT","T118","T119","T152","T153","T181","T182","T188","T195","T196","T197","T198","T199","T209","T211","T212","T213","T214","T229","T230","T231","T232","T233","T234","T235","T236","T237","T238","T239","T240","T241","T264","T265","T266","T269","T270","T271","T274","T275","T276","T277","T278","T279","T280","T281","T309","T310","T322","T345","T355","T356","T357","T358","T360","T361","T362","T363","T364","T365","T366","T367","T368","T369","T370","T374","T375","T408","T409","T410","T432","T433","T434","T439","T440","T441","T442","T443","T444","T445","T446","T447","T448","T449","T450","T480","T481","T482","T483","T484","T513","T526","T527","T528","T559","T560","T561","T562","T563","T564","T565","T566","T567","T570","T571","T588","T589","T590","T596","T597","T598","T623","T624","T627","T628","T629","T630","T631","T632","T668","T669","T670","T671","T672","T673","TIA-S766","TIA-S770","TIA-S771","TIA-S772","TIA-S775","TIA-S776","TIA-S777","TIA-S778","TIA-S804","TIA-S805","TIA-S812","TIA-S813","TIA-S816","TIA-S817","TIA-S818","TIA-S819","TIA-S844","TIA-S845","TIA-S846","TIA-S860","TIA-S861","TIA-S862","TIA-S863","TIA-S868","TIA-S869","TIA-S870","TIA-S871","TIA-S874","TIA-S877","TIA-S903","TIA-S904","TIA-S934","TIA-S935","TIA-S936","TIA-S937","TIA-S938"],"qzj7yv":["N260161","N260162","N260180","N260181","N260182","N260186","S665","S667","S668","S669","S676","S677","S678","S679","S680","S681","S682","S703","S704","S705","S706","S707","S708","S711","S712","S713","S714","S715","S716","S717","S718","S947","S948","S949","S950","S951","S952","S975","S976","S983","S985","S986","S987","S989","SEP09-S982","T018","T019","T020","T024","T025","T051","T070","T071","T072","T073","T074","T075","T076","T077","T083","T084","T085","T105","T106","T107","T111","T112","T113","T117-ALT","T118","T119","T152","T153","T181","T182","T188","T195","T196","T197","T198","T199","T209","T211","T212","T213","T214","T229","T230","T231","T232","T233","T234","T235","T236","T237","T238","T239","T240","T241","T264","T265","T266","T269","T270","T271","T274","T275","T276","T277","T278","T279","T280","T281","T309","T310","T322","T345","T355","T356","T357","T358","T360","T361","T362","T363","T364","T365","T366","T367","T368","T369","T370","T374","T375","T408","T409","T410","T432","T433","T434","T439","T440","T441","T442","T443","T444","T445","T446","T447","T448","T449","T450","T480","T481","T482","T483","T484","T513","T526","T527","T528","T559","T560","T561","T562","T563","T564","T565","T566","T567","T570","T571","T588","T589","T590","T596","T597","T598","T623","T624","T627","T628","T629","T630","T631","T632","T668","T669","T670","T671","T672","T673","TIA-S766","TIA-S770","TIA-S771","TIA-S772","TIA-S775","TIA-S776","TIA-S777","TIA-S778","TIA-S804","TIA-S805","TIA-S812","TIA-S813","TIA-S816","TIA-S817","TIA-S818","TIA-S819","TIA-S844","TIA-S845","TIA-S846","TIA-S860","TIA-S861","TIA-S862","TIA-S863","TIA-S868","TIA-S869","TIA-S870","TIA-S871","TIA-S874","TIA-S877","TIA-S903","TIA-S904","TIA-S934","TIA-S935","TIA-S936","TIA-S937","TIA-S938"],"p08qkt":["N260161","N260162","N260180","N260181","N260182","N260186","S665","S667","S668","S669","S676","S677","S678","S679","S680","S681","S682","S701","S702","S703","S704","S705","S706","S707","S708","S711","S712","S713","S714","S715","S716","S717","S718","S947","S948","S949","S950","S951","S952","S975","S976","S983","S984","S985","S986","S987","S988","S989","S993","S994","S995","S996","SEP09-S980","SEP09-S981","SEP09-S982","T013","T014","T015","T016","T017","T018","T019","T020","T021","T022","T023","T024","T025","T051","T070","T071","T072","T073","T074","T075","T076","T077","T082","T083","T084","T085","T105","T106","T107","T108","T109","T110","T111","T112","T113","T117","T117-ALT","T118","T119","T151","T152","T153","T154","T155","T156","T157","T181","T182","T186","T187","T188","T190","T191","T192","T193","T194","T195","T196","T197","T198","T199","T206","T207","T208","T209","T210","T211","T212","T213","T214","T229","T230","T231","T232","T233","T234","T235","T236","T237","T238","T239","T240","T241","T264","T265","T266","T267","T268","T269","T270","T271","T272","T273","T274","T275","T276","T277","T278","T279","T280","T281","T282","T309","T310","T312","T315","T322","T335","T336","T345","T355","T356","T357","T358","T359","T360","T361","T362","T363","T364","T365","T366","T367","T368","T369","T370","T374","T375","T408","T409","T410","T432","T433","T434","T435","T436","T437","T438","T439","T440","T441","T442","T443","T444","T445","T446","T447","T448","T449","T450","T480","T481","T482","T483","T484","T513","T516","T517","T518","T523","T524","T525","T526","T527","T528","T559","T560","T561","T562","T563","T564","T565","T566","T567","T570","T571","T588","T589","T590","T596","T597","T598","T605","T606","T623","T624","T627","T628","T629","T630","T631","T632","T667","T668","T669","T670","T671","T672","T673","TIA-S766","TIA-S770","TIA-S771","TIA-S772","TIA-S775","TIA-S776","TIA-S777","TIA-S778","TIA-S804","TIA-S805","TIA-S812","TIA-S813","TIA-S814","TIA-S815","TIA-S816","TIA-S817","TIA-S818","TIA-S819","TIA-S844","TIA-S845","TIA-S846","TIA-S847","TIA-S860","TIA-S861","TIA-S862","TIA-S863","TIA-S864","TIA-S865","TIA-S866","TIA-S868","TIA-S869","TIA-S870","TIA-S871","TIA-S873","TIA-S874","TIA-S877","TIA-S895","TIA-S898","TIA-S899","TIA-S903","TIA-S904","TIA-S905","TIA-S906","TIA-S927","TIA-S934","TIA-S935","TIA-S936","TIA-S937","TIA-S938"],"1qrunrt":["S676","S677"],"13sjzgr":["S676","S677"],"qcv8ch":["S676","S677"],"1jgf7d3":["S676","S677"],"jnlg2h":["S676","S677"],"lbo0x5":["S676","S677"],"wk8wor":["S676","S677"],"1s60ud":["S676","S677"],"ytdjn7":["S676","S677"],"1n5rlnx":["S676","S677"],"1wj41vn":["S676","S677"],"1ww9205":["S676","S677"],"1kt4t5p":["S678","S679","S680"],"nfkhy7":["S678","S679","S680"],"lm71":["S678","S679","S680"],"1fj9nqr":["S678","S679","S680"],"gejdkl":["S678","S679","S680"],"1itt0yx":["S678","S679","S680"],"37lomz":["S678","S679","S680"],"1ygyg5h":["S678","S679","S680"],"1dzvy9f":["S678","S679","S680"],"1ouvc45":["S678","S679","S680","T570","T571"],"v599cb":["S678","S679","S680","T570","T571"],"1rcgxz1":["S678","S679","S680","T570","T571"],"vv5ryo":["S681","S682"],"1kcwlxc":["S681","S682"],"1y6olf8":["S681","S682"],"1iz8ts":["S681","S682"],"m792op":["N260180","N260181","N260182","S681","S682","T181","T182","T360","T361","T362"],"1ogupa7":["N260180","N260181","N260182","S681","S682","T181","T182","T360","T361","T362"],"1txf6ip":["N260180","N260181","N260182","S681","S682","T181","T182","T360","T361","T362"],"zqgbvh":["S701","S702","T398","T399"],"17az4rr":["S701","S702"],"y8mq35":["S701","S702"],"1u9idzr":["S701","S702"],"1slpocp":["S701","S702"],"ef0yzd":["S701","S702"],"ozfjj":["S701","S702"],"iodlm1":["S701","S702"],"1bxl6f":["S701","S702"],"1ud3895":["S701","S702"],"ft11wv":["S701","S702"],"1wx2k9d":["S701","S702"],"1mo4wr9":["S701","S702","S984","S988","S993","S994","S995","S996","SEP09-S980","SEP09-S981","T013","T014","T015","T016","T017","T021","T022","T023","T082","T108","T109","T110","T151","T154","T155","T156","T157","T186","T187","T190","T191","T192","T193","T194","T206","T207","T208","T210","T267","T268","T272","T273","T282","T312","T315","T335","T336","T359","T435","T436","T437","T438","T516","T517","T518","T523","T524","T525","T605","T606","T667","TIA-S814","TIA-S815","TIA-S847","TIA-S864","TIA-S865","TIA-S866","TIA-S873","TIA-S895","TIA-S898","TIA-S899","TIA-S905","TIA-S906","TIA-S927"],"m53qhv":["S701","S702","S984","S988","S993","S994","S995","S996","SEP09-S980","SEP09-S981","T013","T014","T015","T016","T017","T021","T022","T023","T082","T108","T109","T110","T151","T154","T155","T156","T157","T186","T187","T190","T191","T192","T193","T194","T206","T207","T208","T210","T267","T268","T272","T273","T282","T312","T315","T335","T336","T359","T435","T436","T437","T438","T516","T517","T518","T523","T524","T525","T605","T606","T667","TIA-S814","TIA-S815","TIA-S847","TIA-S864","TIA-S865","TIA-S866","TIA-S873","TIA-S895","TIA-S898","TIA-S899","TIA-S905","TIA-S906","TIA-S927"],"1q9csvl":["S703","S704","S705","S741","S742","T045","T046"],"18xfoqn":["S703","S704","S705"],"6s8265":["S703","S704","S705"],"hlridv":["S703","S704","S705"],"oga9n9":["S703","S704","S705"],"1muu7j9":["S703","S704","S705","T154","T155","T156","T157"],"r8xb8v":["S703","S704","S705"],"1bsb27d":["S703","S704","S705"],"trc94n":["S703","S704","S705"],"1q47o15":["S703","S704","S705"],"1hqhr67":["S703","S704","S705"],"kihzsh":["S703","S704","S705"],"12twbbt":["S706","S707","S708","T406","T407"],"186nt6r":["S706","S707","S708"],"1sx0oo1":["S706","S707","S708"],"3se1s7":["S706","S707","S708"],"1n7ctf9":["S706","S707","S708"],"1ctm5bf":["S706","S707","S708"],"1l2r00t":["S706","S707","S708"],"1pc86c3":["S706","S707","S708"],"1cn9fe9":["S706","S707","S708"],"tuwcrb":["S706","S707","S708"],"1chdz2d":["S706","S707","S708"],"3cn9x7":["S706","S707","S708"],"ro839p":["S706","S707","S708"],"v1h865":["S706","S707","S708","S717","S718"],"1pjfjkj":["S706","S707","S708","S717","S718"],"bw17eh":["S706","S707","S708","S717","S718"],"1xrwm73":["S706","S707","S708","S717","S718"],"1owja5d":["S706","S707","S708","S717","S718"],"w8r2td":["S706","S707","S708","S717","S718"],"1gz1l37":["S706","S707","S708","S717","S718"],"1kl125p":["S706","S707","S708","S717","S718"],"1469qcr":["S706","S707","S708","S717","S718"],"146bvwx":["S706","S707","S708","S717","S718"],"pp75w7":["S706","S707","S708","S717","S718"],"e8f2h":["S706","S707","S708","S717","S718"],"1y228jp":["S711","S712"],"bt58kj":["S711","S712"],"1qdgmj1":["S711","S712"],"1a44rof":["S711","S712"],"kn25lx":["S711","S712"],"lw5i0f":["S711","S712"],"127fe09":["S711","S712"],"1lypdo7":["S711","S712"],"1alt31x":["S711","S712"],"ewnwx7":["S711","S712"],"fi16e1":["S711","S712"],"506i9f":["S711","S712"],"11jbwgp":["S711","S712"],"8fwsvz":["S711","S712"],"zbeh35":["S711","S712"],"1bx08z3":["S711","S712"],"dhald5":["S711","S712"],"11qsfhz":["S711","S712"],"1d1wnd":["S711","S712"],"vg08of":["S711","S712"],"1dtfndd":["S711","S712"],"1uap5yv":["S711","S712","T188","T563","T564","T566","T567"],"v19us1":["S711","S712","T188","T563","T564","T566","T567"],"1jxopv3":["S711","S712","T188","T563","T564","T566","T567"],"1us42et":["S711","S712","T188","T198","T199","T365","T366","T367","T559","T560","T563","T564","T566","T567","T588","T589","T590"],"1t87o6j":["S711","S712","T188","T198","T199","T365","T366","T367","T559","T560","T563","T564","T566","T567","T588","T589","T590"],"19iabz1":["S711","S712","T188","T198","T199","T365","T366","T367","T559","T560","T563","T564","T566","T567","T588","T589","T590"],"17ysd4w":["S713","S714","S715","S716"],"1i8zs34":["S713","S714","S715","S716"],"162nlt0":["S713","S714","S715","S716"],"ej8o74":["S713","S714","S715","S716"],"1fx9xwd":["S713","S714","S715","S716"],"xqvvw3":["S713","S714","S715","S716"],"49k051":["S713","S714","S715","S716"],"qyxx3k":["S717","S718"],"1pjfgnc":["S717","S718"],"1nwqkgg":["S717","S718"],"dvw1b8":["S717","S718"],"gmukyk":["S717","S718"],"1yxd8m8":["S717","S718"],"1cb1fkc":["S717","S718"],"h4tyuz":["S717","S718"],"fsomux":["S717","S718"],"10qn533":["S717","S718"],"90von1":["S717","S718"],"wegbbn":["S717","S718"],"1kb8t05":["S717","S718"],"29xzwd":["S737","S738"],"1mr6eh7":["S737","S738"],"fil5al":["S737","S738"],"xep0wz":["S737","S738"],"ic569l":["S737","S738"],"1wd8bh3":["S737","S738"],"lkp2sx":["S737","S738"],"1ktpx6d":["S737","S738"],"1ctinl7":["S737","S738"],"1nl6y2t":["S737","S738"],"1lvpf9j":["S737","S738"],"11u5sex":["S737","S738"],"1b3pyrr":["S737","S738"],"h7hawd":["S737","S738"],"prv5g1":["S737","S738"],"dpct67":["S737","S738"],"3k69e9":["S737","S738"],"1orb9cb":["S737","S738"],"gtwyqh":["S737","S738","T179","T180","T323","T324","T325"],"1fk6807":["S737","S738","T179","T180","T323","T324","T325"],"joh0h9":["S737","S738","T179","T180","T323","T324","T325"],"xfavll":["S739","S740"],"1dbl20n":["S739","S740"],"15byw8d":["S739","S740"],"15xnnrj":["S739","S740"],"1587or1":["S739","S740"],"1c8qcrj":["S739","S740"],"pj8nvp":["S739","S740"],"1e70r5d":["S739","S740"],"147fwq3":["S739","S740"],"f2od09":["S739","S740"],"18m1657":["S739","S740"],"77qqnh":["S739","S740"],"x2s1pn":["S739","S740"],"1goqfvt":["S739","S740"],"1iqma7x":["S739","S740"],"bht13v":["S739","S740"],"wwyuct":["S739","S740"],"nr4fin":["S739","S740"],"x1fjc1":["S739","S740"],"1f2n2jj":["S739","S740"],"1tj2g6d":["S739","S740"],"8jmvmh":["S741","S742"],"1iolxpn":["S741","S742"],"rx51jt":["S741","S742"],"2nxppv":["S741","S742"],"1q8b945":["S741","S742"],"hhmhg7":["S741","S742"],"1aw8m9p":["S741","S742"],"1xw4rwl":["S741","S742"],"11hw4zr":["S741","S742"],"1v78il1":["S741","S742","S747","S748","S749","T511","T512"],"1fw2bsf":["S741","S742"],"soqxkd":["S741","S742"],"133syuj":["S741","S742"],"uhqqe5":["S741","S742"],"19pamdb":["S741","S742"],"1h51gdl":["S741","S742"],"xim2nv":["S741","S742"],"126ig0d":["S741","S742"],"2mrz2j":["S741","S742"],"1ranwy1":["S741","S742"],"1rn13gd":["S741","S742"],"bh8cpn":["S741","S742"],"1pr9kml":["S741","S742"],"wvki6n":["S741","S742"],"4z5c27":["S741","S742","T045","T046"],"e6javp":["S741","S742","T045","T046"],"u6bdrx":["S743","S744"],"hh0dht":["S743","S744"],"1fmkw63":["S743","S744"],"lbs4ih":["S743","S744"],"dwmyzr":["S743","S744"],"nkyim5":["S743","S744"],"1lldv4v":["S743","S744"],"17y01w3":["S743","S744","T398","T399","T572","T573","T574","T575"],"yi4sdt":["S743","S744","T398","T399","T572","T573","T574","T575"],"1fkh2s5":["S743","S744"],"1efpd6b":["S743","S744"],"yzx0xh":["S743","S744"],"18rh2v7":["S743","S744"],"vx0azl":["S743","S744"],"lf0r3z":["S743","S744"],"q8kmgx":["S743","S744"],"o0jbsr":["S743","S744"],"1isj4lh":["S743","S744"],"1gwfhgz":["S743","S744"],"1ceu5sh":["S743","S744"],"7sdwvt":["S745","S746","T117"],"1xy9lfb":["S745","S746"],"154watl":["S745","S746"],"21g0jj":["S745","S746"],"1qvuov1":["S745","S746"],"528agb":["S745","S746"],"m7llf9":["S745","S746"],"9xkw6x":["S745","S746","T078","T079","T080","T081","T200","T201","T202","T203","T269","T270","T271","T326","T327","T360","T361","T362","T438","TIA-S806","TIA-S807","TIA-S868","TIA-S869"],"ohcthj":["S745","S746"],"599qr5":["S745","S746"],"5laxxv":["S745","S746"],"cm9qd":["S745","S746"],"1epk7y3":["S745","S746"],"wrzjs5":["S745","S746","T342","T343","T344","T365","T366","T367","TIA-S847"],"z8roh7":["S745","S746"],"ml8z0h":["S745","S746"],"z84d73":["S745","S746"],"138zgeh":["S745","S746"],"14m3a25":["S745","S746"],"1joqq1z":["S745","S746"],"scqw3t":["S745","S746"],"my2mun":["S745","S746"],"hhpan5":["S745","S746","S973","S974"],"vmo4fj":["S745","S746"],"11bgk4p":["S745","S746"],"1x4dj8h":["S745","S746"],"2eslpj":["S745","S746"],"d3oj95":["S745","S746","T232"],"8jnpm3":["S745","S746"],"knxpst":["S745","S746"],"x9ms3f":["S745","S746"],"1i7nqux":["S745","S746"],"1ut9qi9":["N260140","N260141","S745","S746","T392","T393","T394","T618"],"1s5qerz":["N260140","N260141","S745","S746"],"1c2kd2p":["N260140","N260141","S745","S746"],"j7usvf":["N260140","N260141","S745","S746"],"1sd0s7l":["N260134","N260140","N260141","S745","S746"],"q2q4bz":["N260140","N260141","S745","S746"],"1ji9f1x":["N260140","N260141","S745","S746"],"195pk05":["S747","S748","S749"],"1p4dcxr":["S747","S748","S749"],"vw0c35":["S747","S748","S749"],"g8qb7b":["S747","S748","S749"],"1l9vsyl":["S747","S748","S749"],"gokuln":["S747","S748","S749"],"hafhrp":["S747","S748","S749"],"6u1zld":["S747","S748","S749"],"1n34cxj":["S747","S748","S749"],"1rjvhtz":["S747","S748","S749"],"naysc9":["S747","S748","S749"],"bdbfxf":["S747","S748","S749"],"1b16btx":["S747","S748","S749"],"16sacwj":["S747","S748","S749"],"1w4v1jp":["S747","S748","S749"],"1hcebx3":["S747","S748","S749"],"1bozs2x":["S747","S748","S749"],"xl4y0j":["S747","S748","S749"],"1ejdcl":["S747","S748","S749"],"1sp6h5v":["S747","S748","S749"],"173y9vp":["S747","S748","S749"],"1m9ub5z":["S747","S748","S749"],"esb85d":["S747","S748","S749"],"bdtpy7":["S747","S748","S749"],"1m9v3s1":["S747","S748","S749"],"19ahyvz":["S747","S748","S749"],"pvbu3p":["S747","S748","S749"],"n8xea1":["S747","S748","S749","T015","T016","T017"],"58el7b":["S747","S748","S749"],"1r7n5u1":["S747","S748","S749"],"15h7j37":["S747","S748","S749"],"f76r8j":["S747","S748","S749","T511","T512"],"66hvpd":["S747","S748","S749","T511","T512"],"1jpnf5l":["S750","S751"],"1t8sojz":["S750","S751"],"11jckld":["S750","S751"],"erd0jr":["S750","S751"],"qiim4x":["S750","S751"],"1voj3of":["S750","S751"],"9942zd":["S750","S751"],"mny2z1":["S750","S751","TIA-S861"],"11rm6oz":["S750","S751","TIA-S861"],"17rtwj5":["S750","S751"],"sbh6yf":["S750","S751"],"zdw4yx":["S750","S751"],"14af1dj":["S750","S751"],"19lf0yl":["S750","S751"],"1ezoj11":["S750","S751"],"h8fhwj":["S750","S751"],"lhi8w5":["S750","S751"],"ahgzd3":["S750","S751"],"bnnz4g":["S752","S753","S754","S755"],"jp799o":["S752","S753","S754","S755"],"yzi84o":["S752","S753","S754","S755"],"n099z0":["S752","S753","S754","S755"],"14ay3n":["S752","S753","S754","S755","TIA-S760"],"1f22e19":["S752","S753","S754","S755","TIA-S760"],"zypdcl":["S752","S753","S754","S755","TIA-S760"],"1dw1ybv":["S752","S753","S754","S755","TIA-S760"],"15raxpt":["S752","S753","S754","S755","T114","T115","T116","T572","T573","T574","T575","T660","T661","TIA-S905","TIA-S906"],"1rpwnwb":["S752","S753","S754","S755","T660","T661"],"1rbxqbx":["S752","S753","S754","S755"],"1frjdcb":["S752","S753","S754","S755"],"19p3ki1":["S752","S753","S754","S755"],"gauq9d":["S752","S753","S754","S755","T660","T661"],"mtyc7j":["S752","S753","S754","S755"],"ef6rld":["S752","S753","S754","S755"],"psx4mj":["S752","S753","S754","S755"],"3eni21":["S752","S753","S754","S755","T467","T468","T469"],"9euzzr":["S752","S753","S754","S755","T467","T468","T469"],"wsrwrh":["S752","S753","S754","S755","T467","T468","T469"],"r9jry7":["S973","S974"],"1dbre":["S973","S974"],"1fgfztf":["S973","S974"],"17sykhd":["S973","S974"],"1ss8kfl":["S973","S974"],"13h84qo":["S973","S974"],"jtua6p":["S973","S974"],"b3r023":["S973","S974"],"1c6hxqe":["S973","S974"],"1as2at3":["S973","S974"],"1wi9tlp":["S973","S974"],"84u7g5":["S973","S974"],"1e8aq5z":["S973","S974"],"uhg3g6":["S980"],"y80kc2":["S980"],"1cptsjs":["S980"],"1dbustp":["S981","T433","T434"],"5t9mu4":["S981"],"6roxbb":["S981"],"7alih5":["S981"],"4ue0oq":["S981"],"1eu44bl":["S981"],"qzatnz":["S981"],"bd54t1":["S983","SEP09-S982"],"1gz1ajj":["S983","SEP09-S982"],"dfcwbd":["S983","SEP09-S982"],"t6fvuv":["S983","SEP09-S982"],"ibn1mx":["S975","S976","S983","SEP09-S982"],"bg3627":["S975","S976","S983","SEP09-S982"],"1gixle9":["S975","S976","S983","SEP09-S982"],"1wdssxl":["S984"],"mdgj4f":["S984"],"1rizbex":["S984"],"16icz4n":["S984"],"xvktnx":["S984","T015","T016","T017"],"jd1whv":["S984","T015","T016","T017"],"i6o6jp":["S984","T015","T016","T017"],"6y6gsl":["S985","S986","S987"],"1flcvg7":["S985","S986","S987"],"18ggp0l":["S985","S986","S987"],"1nbuzff":["S985","S986","S987"],"79rlyl":["S985","S986","S987"],"186kzmx":["S985","S986","S987"],"rxgwmz":["S985","S986","S987"],"z0zy85":["S985","S986","S987"],"q166ib":["S985","S986","S987"],"1q8hvxh":["S947","S949","S985","S986","S987","TIA-S775","TIA-S776"],"1vi5ml7":["S947","S949","S985","S986","S987","TIA-S775","TIA-S776"],"h7sm5p":["S947","S949","S985","S986","S987","TIA-S775","TIA-S776"],"hvoqvs":["S988"],"z8i8dg":["S988"],"1do3sgo":["S988"],"1dqozjg":["S988"],"yz1s9k":["S988"],"7u59pp":["S988"],"1ffzb6b":["S988"],"lyrsn1":["S988"],"1f8tahn":["S988"],"1ratkhp":["S988","T186","T187","T438"],"1rgrys3":["S988","T186","T187","T438"],"12t7f4l":["S988","T186","T187","T438"],"1kb81bd":["S989"],"1nhygb":["S989"],"1okxoyp":["S989"],"nnqskn":["S989"],"1h477ll":["S989"],"1olziat":["S989"],"15dt78v":["S989"],"1875jjd":["S989"],"mceghj":["S989"],"prreyl":["S989"],"x7y1qr":["S989"],"vbg4ph":["S989"],"1ljmtt5":["S993"],"i24v1b":["S993"],"1b1emh5":["S993"],"oax4xb":["S993"],"unwuz5":["S993"],"ybor5t":["S993"],"tw17iv":["S993"],"1yxou41":["S993"],"kw2g5r":["S993"],"op836t":["S993","T021","T022","T023","TIA-S898","TIA-S899"],"gmwggr":["S993","T021","T022","T023","TIA-S898","TIA-S899"],"ripyst":["S993","T021","T022","T023","TIA-S898","TIA-S899"],"1p267ol":["S994","S995","S996"],"7gi0rb":["S994","S995","S996"],"1e2nbvd":["S994","S995","S996"],"1rg3zxz":["S994","S995","S996"],"15dhrep":["S994","S995","S996"],"1y1f9xj":["S994","S995","S996"],"zffyx":["S994","S995","S996"],"pvrswx":["S994","S995","S996"],"1u8ivpr":["S994","S995","S996"],"1s12mpt":["S994","S995","S996"],"1vpsswn":["S994","S995","S996"],"17zkk1d":["S994","S995","S996"],"swhydr":["S994","S995","S996"],"yg4k1l":["S994","S995","S996"],"1q1kadz":["S994","S995","S996"],"1g7fr6p":["S994","S995","S996"],"13lzhbb":["S994","S995","S996"],"zdh6ux":["S994","S995","S996"],"1a3j2vp":["S994","S995","S996","T618"],"n2j5n":["S994","S995","S996"],"1szx9s5":["S994","S995","S996"],"ajq27n":["S994","S995","S996"],"ik0071":["S994","S995","S996"],"2gk15f":["S994","S995","S996"],"tt91zp":["S994","S995","S996"],"sqmjdt":["SEP09-S980","SEP09-S981"],"b1pa3f":["SEP09-S980","SEP09-S981"],"a1qr85":["SEP09-S980","SEP09-S981"],"u6fbd7":["SEP09-S980","SEP09-S981"],"alr1h9":["SEP09-S980","SEP09-S981"],"1t4wxy5":["SEP09-S980","SEP09-S981"],"zbcq5f":["SEP09-S980","SEP09-S981"],"1gelf9p":["SEP09-S980","SEP09-S981"],"yop7yj":["SEP09-S980","SEP09-S981"],"1ilear5":["SEP09-S980","SEP09-S981","T192","T193","T194","T206","T207","T335","T336","T516","T517","T518"],"12hcxx3":["SEP09-S980","SEP09-S981","T192","T193","T194","T206","T207","T335","T336","T516","T517","T518"],"t6qqy1":["SEP09-S980","SEP09-S981","T192","T193","T194","T206","T207","T335","T336","T516","T517","T518"],"18tcbu4":["T013","T014"],"15sxfk":["T013","T014"],"5arkms":["T013","T014"],"18vcsds":["T013","T014"],"1xg76eu":["T013","T014"],"532oce":["T013","T014"],"1vfk0z2":["T013","T014"],"1s2ns39":["T015","T016","T017"],"fyoj37":["T015","T016","T017"],"96t0rh":["T015","T016","T017"],"j1n4z7":["T015","T016","T017"],"saw2d1":["T015","T016","T017"],"12k2a4f":["T015","T016","T017"],"j3m33t":["T015","T016","T017"],"1xcntif":["T015","T016","T017"],"1dswq":["T018","T019","T020"],"50sbhq":["T018","T019","T020"],"17ceq0q":["T018","T019","T020"],"1n4p6xq":["T018","T019","T020"],"1pqomyu":["T018","T019","T020"],"c93ao6":["T018","T019","T020"],"10lcod4":["T018","T019","T020"],"1l5xh4":["T018","T019","T020"],"tuc5h4":["T018","T019","T020"],"1nbm7kc":["T018","T019","T020"],"1xej7p4":["T018","T019","T020"],"1mz6qpp":["T018","T019","T020"],"2gbvyv":["T018","T019","T020"],"15il0z5":["T018","T019","T020"],"8z3edr":["T018","T019","T020"],"g6z9il":["T018","T019","T020"],"1dn4dfn":["T018","T019","T020"],"l4oe05":["T018","T019","T020"],"12hsfod":["T021","T022","T023"],"ok7k2r":["T021","T022","T023"],"1ay4fh9":["T021","T022","T023"],"1h1hwoj":["T021","T022","T023"],"1ybl85":["T021","T022","T023"],"fds9h":["T021","T022","T023"],"1s0f7uj":["T021","T022","T023"],"vuknut":["T021","T022","T023"],"5olyur":["T021","T022","T023"],"1e5vv9s":["T024","T025"],"1iy6v5w":["T024","T025"],"18xjzxc":["T024","T025"],"1psct4t":["T026","T027"],"cx4twz":["T026","T027"],"ellqhn":["T026","T027"],"pmelxh":["T026","T027"],"1gjkxgp":["T026","T027"],"1mjmei7":["T026","T027"],"1pykwgx":["T026","T027","T147","T148","T149","T150","T404","T405","TIA-S856","TIA-S857"],"1i1rqll":["T026","T027"],"e4fzzr":["T026","T027"],"uu9n4t":["T026","T027"],"hsohmn":["T026","T027"],"1mcopmp":["T026","T027"],"12hrhbv":["T026","T027"],"1o49px9":["T026","T027"],"1cd13a3":["T026","T027"],"1iq64m1":["T026","T027"],"153tt6e":["S979","T040","T041","T042"],"1sb3mv1":["S979","T040","T041","T042"],"161jl6c":["S979","T040","T041","T042"],"t6dg2o":["S979","T040","T041","T042"],"1uv16ew":["T040","T041","T042"],"ojnxmo":["T040","T041","T042"],"6cqi1n":["S979","T040","T041","T042"],"as7bvy":["S979","T040","T041","T042"],"baswb2":["S979","T040","T041","T042"],"r4r3ua":["T040","T041","T042"],"y1hvlq":["T040","T041","T042"],"rw757v":["T040","T041","T042"],"1n9he95":["T040","T041","T042"],"1c7dscg":["T040","T041","T042"],"1w5bmjs":["T040","T041","T042"],"w5xrpt":["T040","T041","T042"],"1a4z6h7":["T040","T041","T042"],"xer3cj":["S982","T040","T041","T042"],"nti72d":["S982","T040","T041","T042"],"4lj5zr":["S982","T040","T041","T042"],"1ygv545":["S982","T040","T041","T042"],"xl49aj":["S982","T040","T041","T042"],"h69ugt":["S982","T040","T041","T042"],"2ix61n":["S982","T040","T041","T042"],"1f59fix":["S982","T040","T041","T042"],"15bnxb0":["S982","T040","T041","T042"],"t5xcm4":["S982","T040","T041","T042"],"rrusg4":["S982","T040","T041","T042"],"7tvlzs":["S982","T040","T041","T042"],"bkdyic":["S982","T040","T041","T042"],"1ciwsvk":["S982","T040","T041","T042"],"1o2r120":["S982","T040","T041","T042"],"1opimhd":["S982","T040","T041","T042"],"4smjjn":["S982","T040","T041","T042"],"1dzoc19":["S982","T040","T041","T042"],"1srv1ez":["S982","T040","T041","T042"],"142be71":["S982","T040","T041","T042"],"vtn133":["S982","T040","T041","T042"],"1c2uxph":["S982","T040","T041","T042"],"1v9wk23":["S982","T040","T041","T042"],"1pt2rr1":["S982","T040","T041","T042"],"1iq2fdn":["S982","T040","T041","T042"],"q3sdp5":["S982","T040","T041","T042"],"1qn7obd":["S982","T040","T041","T042"],"1sgp2o7":["S982","T040","T041","T042"],"1q089w9":["S982","T040","T041","T042"],"u8esfn":["S982","T040","T041","T042"],"1q17wt9":["S982","T040","T041","T042"],"c92m63":["S982","T040","T041","T042"],"11kd6ex":["S982","T040","T041","T042"],"1d6yue5":["T043","T044"],"1j11umv":["T043","T044"],"1gej0r5":["T043","T044"],"12e11pd":["T043","T044"],"54om8v":["T043","T044"],"15yusgx":["T043","T044"],"emrucb":["T043","T044"],"1pddn1":["T043","T044"],"nakv7v":["T043","T044"],"1oq28qx":["T043","T044"],"1iviq94":["T045","T046"],"1ujyudk":["T045","T046"],"h41pgx":["T045","T046"],"q6vx05":["T045","T046"],"1884frz":["T045","T046"],"sf1z8h":["T045","T046"],"zdjnof":["T045","T046"],"1p50w9x":["T045","T046"],"146e3ip":["T045","T046"],"1sl7x67":["T045","T046"],"1gpnymp":["T045","T046"],"1g9mk23":["T045","T046"],"zja691":["T047","T048","T049"],"75ixtz":["T047","T048","T049"],"yzzezp":["T047","T048","T049"],"1sn345r":["T047","T048","T049"],"2b5go9":["T047","T048","T049"],"19s20mj":["T047","T048","T049"],"5xcqip":["T047","T048","T049"],"cyuyv9":["T047","T048","T049"],"128bmb3":["T047","T048","T049"],"c2cie5":["T047","T048","T049"],"1ir5bbx":["T047","T048","T049"],"141uk7f":["T047","T048","T049"],"1bsy0fx":["T047","T048","T049"],"13zjk7v":["T047","T048","T049"],"zsx40p":["T047","T048","T049"],"1bu3znh":["T047","T048","T049","T223","T224"],"1ytrrob":["T047","T048","T049"],"5zwu99":["T047","T048","T049"],"176crkf":["T047","T048","T049"],"1ne6v45":["T047","T048","T049","T078","T079","T080","T081","T326","T327","T360","T361","T362","T470","T471","T472","TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803","TIA-S806","TIA-S807"],"1oyprub":["T047","T048","T049"],"uuniz5":["T047","T048","T049"],"1nsb6jd":["T050","T601","T602","T603","T604"],"1hnmvhz":["T050"],"1u8y1ix":["T050"],"m1lcae":["T050"],"1ub975m":["T050"],"1y2f04m":["T050"],"1je80c1":["T050"],"3tlk4f":["T050"],"v23i4":["T050"],"x9pw58":["T050"],"24g170":["T050"],"14i2mc5":["T050"],"1ah35h6":["T050"],"zlbtli":["T050"],"8mp6ju":["T050"],"dntzy0":["T050"],"5jjw6o":["T050"],"y85ggo":["T050"],"1p9wfba":["T050"],"1qya84a":["T050"],"ryzgu5":["T050","T179","T180","T323","T324","T325","T337","T338","T339","T559","T560","T588","T589","T590"],"186dtc9":["T050"],"5r5fj7":["T050"],"1ivnmbx":["T050"],"k5xrtj":["T050"],"1rjogax":["T050"],"1yivcbz":["T050"],"d56zrx":["T050"],"5q6869":["T050"],"h6edhv":["T050"],"11rx69t":["T050"],"x9gt4p":["T051"],"1gexn1b":["T051"],"xq1jxx":["T051"],"y2c1qq":["T051"],"hbf9md":["T051"],"1y6n1xj":["T051"],"1jffkl8":["T051"],"1rhadmx":["T051"],"1i9r7fy":["T051"],"1j946k":["T051","T117","T403","T467","T468","T469","T480","T481","T482","T483","T485","T486","T513","T565","TIA-S761"],"vi2isd":["T051"],"p2nur7":["T051"],"75ky9h":["T051"],"1riysvz":["T051"],"1umbfi1":["T051"],"15tou93":["T051"],"1p9frox":["T051"],"qf1s53":["T051"],"1w8ptd5":["T051"],"juylnd":["T052","T053","T054","T631","T632","TIA-S862","TIA-S863"],"v86558":["T052","T053","T054"],"kzdh7k":["T052","T053","T054"],"1gkeuub":["T052","T053","T054"],"10sxphm":["T052","T053","T054"],"1e6bb4i":["T052","T053","T054"],"umkb95":["T052","T053","T054"],"1lx4d4c":["T052","T053","T054"],"p6lojr":["T052","T053","T054"],"7a7q7i":["T052","T053","T054"],"3hcdqx":["T052","T053","T054"],"hbvbnr":["T052","T053","T054"],"1en580p":["T052","T053","T054"],"14hbw1z":["T052","T053","T054"],"tleht9":["T052","T053","T054"],"2vpqxh":["T052","T053","T054"],"12giyoz":["T052","T053","T054"],"1x5m1qd":["T052","T053","T054"],"p8e7gn":["T052","T053","T054"],"yn86b9":["T052","T053","T054"],"190uk03":["T052","T053","T054"],"1tm4vq9":["T052","T053","T054"],"1nyj1ol":["T070","T071","T072"],"1xs5p6f":["T070","T071","T072"],"m7usdh":["T070","T071","T072"],"b4ef6j":["T070","T071","T072"],"6pq6b1":["T070","T071","T072"],"1e9hypl":["T070","T071","T072"],"o0jfd7":["T070","T071","T072"],"1wwq6fp":["T070","T071","T072"],"1ahv63n":["T070","T071","T072"],"gd9vhh":["T070","T071","T072","T269","T270","T271"],"x93mxn":["T070","T071","T072","T269","T270","T271"],"bds3ql":["T070","T071","T072","T269","T270","T271"],"1e23n8o":["T073","T074","T075","T345"],"1fh3fe0":["T073","T074","T075","T345"],"183oqv0":["T073","T074","T075","T345"],"13v0qdk":["T073","T074","T075","T345"],"1afc1t":["T073","T074","T075","T076","T077","T083","T084","T085","T345"],"lbgd3b":["T073","T074","T075","T076","T077","T083","T084","T085","T345"],"1nsy2qh":["T073","T074","T075","T076","T077","T083","T084","T085","T345"],"esuynh":["T076","T077"],"fa483r":["T076","T077"],"1togdep":["T076","T077"],"1sidf33":["T076","T077"],"qzzyg5":["T078","T079","T080","T081"],"oy02h7":["T078","T079","T080","T081"],"a77p71":["T078","T079","T080","T081"],"4v3jfn":["T078","T079","T080","T081"],"g07mbp":["T078","T079","T080","T081"],"18a8mpv":["T078","T079","T080","T081"],"1gwmwvh":["T078","T079","T080","T081"],"13z9g4t":["T078","T079","T080","T081"],"ro5s1v":["T078","T079","T080","T081"],"1vpg5jl":["T078","T079","T080","T081"],"h5o9cr":["T078","T079","T080","T081"],"11nqe4d":["T078","T079","T080","T081"],"fmn8b":["T078","T079","T080","T081"],"eqzt7x":["T078","T079","T080","T081"],"1wkrfu3":["T078","T079","T080","T081"],"sck71l":["T078","T079","T080","T081"],"7urq05":["T078","T079","T080","T081"],"194nk5f":["T078","T079","T080","T081"],"w3mw4l":["T078","T079","T080","T081"],"18ra4ur":["T078","T079","T080","T081"],"1s7npp1":["T078","T079","T080","T081"],"1gv8u53":["T078","T079","T080","T081"],"1f3k4tj":["T078","T079","T080","T081","T326","T327","T360","T361","T362","TIA-S806","TIA-S807"],"1bnvj09":["T078","T079","T080","T081","T326","T327","TIA-S806","TIA-S807"],"12bb3xj":["T078","T079","T080","T081","T326","T327","TIA-S806","TIA-S807"],"zu6uvh":["T078","T079","T080","T081","T326","T327","TIA-S806","TIA-S807"],"1785qpf":["T078","T079","T080","T081","T326","T327","T470","T471","T472","TIA-S806","TIA-S807"],"1njoq7p":["T078","T079","T080","T081","T326","T327","T470","T471","T472","TIA-S806","TIA-S807"],"1rnqsfr":["T078","T079","T080","T081","T326","T327","T470","T471","T472","TIA-S806","TIA-S807"],"14c4dx":["T078","T079","T080","T081","T326","T327","T470","T471","T472","TIA-S806","TIA-S807"],"bzo83n":["T078","T079","T080","T081","T326","T327","T470","T471","T472","TIA-S806","TIA-S807"],"1i993dt":["T078","T079","T080","T081","T326","T327","T470","T471","T472","TIA-S806","TIA-S807"],"272h3l":["T082"],"1dri39j":["T082"],"14obish":["T082"],"2x8bz3":["T082"],"1tqprfd":["T082"],"9vlq2n":["T082"],"19y3pxd":["T082"],"cp2eu9":["T083","T084","T085"],"1nlxs53":["T083","T084","T085"],"171l3qd":["T083","T084","T085"],"mggy8r":["T083","T084","T085"],"tif625":["T083","T084","T085"],"k74smt":["T083","T084","T085"],"1ght7i7":["T083","T084","T085"],"1nqh67t":["T083","T084","T085"],"22hyuf":["T083","T084","T085"],"ewvsu2":["T105","T106","T107"],"1seaqm":["T105","T106","T107"],"2dvq9y":["T105","T106","T107"],"1ti9wzq":["T105","T106","T107"],"ghra7s":["T105","T106","T107"],"1nuta8c":["T105","T106","T107"],"hxm2k8":["T105","T106","T107"],"fcv5gl":["T108","T109","T110"],"13u19xz":["T108","T109","T110"],"1ftsoyp":["T108","T109","T110"],"tct17r":["T108","T109","T110"],"lz42rd":["T108","T109","T110"],"o2hitd":["T108","T109","T110"],"gwh07r":["T108","T109","T110"],"mbhn5d":["T108","T109","T110"],"worlu7":["T108","T109","T110"],"1xvxla9":["T108","T109","T110"],"1h0jc3r":["T108","T109","T110"],"tty1sp":["T108","T109","T110"],"mtxkq1":["T111","T112","T113"],"106a4bs":["T111","T112","T113"],"1wd25k8":["T111","T112","T113"],"vecjr0":["T111","T112","T113"],"yfl2tk":["T111","T112","T113"],"1n8e8ti":["T111","T112","T113"],"1icuv6":["T111","T112","T113"],"4h0ifu":["T111","T112","T113"],"q0xc62":["T111","T112","T113"],"edyk04":["T111","T112","T113"],"16epn54":["T111","T112","T113"],"sipvz8":["T111","T112","T113"],"cl45dl":["T114","T115","T116","T355","T356","T357","T358","T395","T396","T397"],"qvsv0b":["T114","T115","T116"],"5ugufx":["T114","T115","T116"],"etgisr":["T114","T115","T116"],"t156np":["T114","T115","T116"],"686fdl":["T114","T115","T116"],"102has7":["T114","T115","T116"],"sb4t15":["T114","T115","T116"],"9un9zz":["T114","T115","T116"],"4w02f3":["T114","T115","T116"],"1yp31bt":["T114","T115","T116"],"11e9ded":["T114","T115","T116","T195","T196","T197","T514","T515","T660","T661"],"15eg217":["T114","T115","T116"],"ra934t":["T114","T115","T116"],"b0v9cr":["T114","T115","T116"],"kvs2b1":["T114","T115","T116"],"1igtxpn":["T114","T115","T116"],"ojg23t":["T114","T115","T116"],"a8mlvx":["T114","T115","T116"],"b1ex7":["T114","T115","T116"],"1t8qvwd":["T114","T115","T116"],"ubjkwv":["T114","T115","T116"],"1kf1fdh":["T114","T115","T116"],"2fp65f":["T114","T115","T116"],"1bzomv5":["T114","T115","T116"],"1214f6x":["T117"],"l3gj1b":["T117"],"2dvunp":["T117"],"bv37g3":["T117"],"2hez4x":["T117"],"122j88m":["T117"],"17vqacd":["T117","TIA-S838","TIA-S839","TIA-S840"],"1kheczz":["T117"],"148ffr5":["T117"],"13g6kff":["T117"],"1jxi2qw":["T117"],"7u11qv":["T117"],"mzavil":["T117"],"z5sg1m":["T117"],"irzyah":["T117","T330","T331","T332","T333","T334"],"7ondj7":["T117"],"1t4o44w":["T117"],"13gvkk1":["T117"],"1cqdgme":["T117"],"bj5u39":["T117","T117-ALT","T118","T119"],"c8dr47":["T117","T117-ALT","T118","T119"],"1gqkkc5":["T117","T117-ALT","T118","T119"],"ehbfif":["T117"],"195cu5d":["T117"],"crp23j":["T117"],"1mw7utt":["T117","T117-ALT","T118","T119"],"aa5yfn":["T117","T117-ALT","T118","T119"],"1uo6dxd":["T117"],"zl93if":["T117"],"147yizd":["T117"],"1kfoed":["T117","T117-ALT","T118","T119"],"dyv0on":["T117"],"kkkxn5":["T117"],"1bv986n":["T117"],"grclxh":["T117"],"mcbph7":["T117"],"1qct80d":["T117"],"ulas41":["T117"],"1untwv":["T117"],"pkvj9b":["T117-ALT","T118","T119"],"aelgvt":["T117-ALT","T118","T119"],"aq4qlj":["T117-ALT","T118","T119"],"1697khl":["T117-ALT","T118","T119"],"gy5cv":["T117-ALT","T118","T119"],"1s5650h":["T117-ALT","T118","T119"],"xy4m8f":["T117-ALT","T118","T119"],"lftp6x":["T117-ALT","T118","T119"],"4y5ehj":["T117-ALT","T118","T119"],"5nwxe5":["T117-ALT","T118","T119","T448","T449","T631","T632"],"nm30o3":["T117-ALT","T118","T119","T448","T449","T631","T632"],"zfe35x":["T117-ALT","T118","T119","T448","T449","T631","T632"],"zva841":["T120","T121"],"1ordixn":["T120","T121"],"qdndsp":["T120","T121"],"gl1qyl":["T120","T121"],"7yupjz":["T120","T121"],"1055cjp":["T120","T121"],"1qlf9j7":["T120","T121"],"1pf7z35":["T120","T121"],"1t6yro7":["T120","T121"],"83awgx":["T120","T121"],"1as90wj":["T120","T121"],"1rz0d3p":["T120","T121"],"19q54f7":["T120","T121"],"11rxsht":["T120","T121"],"1degfsl":["T120","T121","T572","T573","T574","T575"],"157h3xz":["T120","T121"],"1gx2w1":["T120","T121"],"19tvg3b":["T120","T121"],"7vs1md":["T120","T121"],"k9cm6b":["T120","T121"],"16kprs5":["T120","T121"],"1swmbmv":["T120","T121"],"v38pk1":["T120","T121"],"1lqze6v":["T120","T121"],"1ql3hep":["T120","T121"],"1nuvp3n":["T120","T121"],"5iud05":["T120","T121"],"2epew3":["T120","T121"],"1j2l7k1":["T120","T121"],"1fod47l":["T120","T121"],"uuji87":["T120","T121"],"bzawkl":["T120","T121"],"1fbcc7n":["T120","T121"],"pbrmhh":["T120","T121"],"1pnt7tj":["T120","T121"],"dxp9ad":["T120","T121"],"x7df5r":["T120","T121"],"1hax075":["T120","T121"],"4hytvj":["T120","T121"],"13nv01x":["T120","T121"],"puwewh":["T120","T121","T206","T207"],"1258ztb":["T120","T121"],"66x2y9":["T120","T121"],"1bqiror":["T120","T121"],"x6hosh":["T120","T121","T660","T661"],"s1b9rz":["T120","T121","T660","T661"],"163q7id":["T120","T121","T660","T661"],"44bn57":["T141","T142"],"1i8z2l5":["T141","T142"],"15muhfb":["T141","T142"],"m69w1":["T141","T142"],"vi01d9":["T141","T142","T435","T605","T606"],"8cfrpb":["T141","T142"],"ipzqpd":["T141","T142"],"1iixgqf":["T141","T142"],"mkju2p":["T141","T142","T340","T341","T476","T477","T478","T479"],"9s44jz":["T141","T142"],"1v701e1":["T141","T142"],"wu5ul5":["T141","T142"],"1dsxfcv":["T141","T142"],"bu3se1":["T141","T142"],"qm3we3":["T141","T142"],"1291yym":["T141","T142"],"18hyoa6":["T141","T142"],"h1lby":["T141","T142"],"ej3hf6":["T141","T142"],"94o741":["T141","T142"],"1xypswg":["T141","T142"],"agupcs":["T141","T142"],"17hy2p4":["T141","T142"],"paushc":["T141","T142"],"1laefqi":["T141","T142","TIA-S856"],"164cih6":["T141","T142"],"sx7lt6":["T141","T142"],"1biqj12":["T141","T142"],"1q9azl4":["T141","T142"],"11os0pw":["T141","T142"],"1ufahw4":["T141","T142"],"1gv6e5h":["T143","T144","T145","T146"],"1pr4avr":["T143","T144","T145","T146"],"3ldkl9":["T143","T144","T145","T146"],"djomd9":["T143","T144","T145","T146"],"qkj6u7":["T143","T144","T145","T146"],"1547q75":["T143","T144","T145","T146","TIA-S847"],"i6h6gr":["T143","T144","T145","T146"],"1640utl":["T143","T144","T145","T146"],"16zo2mv":["T143","T144","T145","T146"],"17pxtqh":["T143","T144","T145","T146"],"z5i6lf":["T143","T144","T145","T146"],"15awpeh":["T143","T144","T145","T146"],"saasar":["T143","T144","T145","T146"],"1qlmeqt":["T143","T144","T145","T146"],"1tbsyj7":["T143","T144","T145","T146"],"4q28oh":["T143","T144","T145","T146"],"s17o71":["T143","T144","T145","T146"],"1afxxp7":["T143","T144","T145","T146"],"1h4ght9":["T143","T144","T145","T146"],"1y8s1hr":["T143","T144","T145","T146"],"1s3k5m1":["T143","T144","T145","T146","T316","T317","T392","T393","T394"],"g18ctz":["T143","T144","T145","T146","T316","T317","T392","T393","T394"],"jjgrq5":["T143","T144","T145","T146","T316","T317","T392","T393","T394"],"us8lhx":["T147","T148","T149","T150"],"1y1n1zj":["T147","T148","T149","T150"],"9nc4f5":["T147","T148","T149","T150"],"1efv0mz":["T147","T148","T149","T150"],"nfguat":["T147","T148","T149","T150"],"1rok4e9":["T147","T148","T149","T150"],"1066lin":["T147","T148","T149","T150"],"d8zk5x":["T147","T148","T149","T150"],"eoo3l7":["T147","T148","T149","T150"],"adb5kh":["T147","T148","T149","T150"],"h63e4r":["T147","T148","T149","T150"],"f65dh":["T147","T148","T149","T150"],"1tiasbl":["T147","T148","T149","T150"],"1s76k93":["T147","T148","T149","T150"],"12a6eeu":["T147","T148","T149","T150"],"1snvrq":["T147","T148","T149","T150"],"19bpz7a":["T147","T148","T149","T150"],"1wqhop6":["T147","T148","T149","T150"],"120811k":["T147","T148","T149","T150"],"lukgck":["T147","T148","T149","T150"],"vgwhf8":["T147","T148","T149","T150"],"1b87rgd":["T151","T473","T474","T475"],"1w0hd0m":["T151"],"1sz6j7i":["T151"],"bfbyxy":["T151"],"1njnep2":["T151"],"1te04b0":["T151"],"1pcyi00":["T151"],"1gxpwus":["T151"],"11eo1ao":["T151"],"1nresna":["T151"],"1k3yuoe":["T151"],"1hw24f2":["T151"],"lb0p51":["T151","T198","T199"],"dvjds3":["T151"],"1f5xbhp":["T151"],"l2opwd":["T151"],"1vlmapf":["T151"],"15h4ykh":["T152","T153","TIA-S841","TIA-S842","TIA-S843"],"1w6zsbw":["T152","T153"],"1nvom77":["T152","T153"],"uiuksp":["T152","T153"],"9qofjj":["T152","T153"],"lw358x":["T152","T153"],"1n4tm6e":["T152","T153"],"1ozti69":["T152","T153"],"18middv":["T152","T153"],"1cpv565":["T152","T153"],"1d5vkyz":["T152","T153"],"khrhon":["T152","T153","T337","T338","T339"],"1phwyph":["T152","T153"],"w2rx63":["T152","T153"],"3hsxwd":["T152","T153"],"6latoo":["T152","T153"],"ooizh8":["T152","T153"],"1gz1z8o":["T152","T153"],"ks4rtp":["T154","T155","T156","T157"],"uxqi7f":["T154","T155","T156","T157"],"po63cl":["T154","T155","T156","T157"],"1yuovmj":["T154","T155","T156","T157"],"a3iicl":["T154","T155","T156","T157"],"37kloz":["T154","T155","T156","T157"],"1iyrzbv":["T154","T155","T156","T157"],"145cjyt":["T154","T155","T156","T157"],"1v3amq3":["T154","T155","T156","T157"],"1naplod":["T154","T155","T156","T157"],"12s7vot":["T154","T155","T156","T157","T519","T520"],"38memr":["T154","T155","T156","T157"],"46lpbx":["T154","T155","T156","T157"],"1525spn":["T154","T155","T156","T157"],"2gijw5":["T154","T155","T156","T157","TIA-S814","TIA-S815"],"1xvuqsr":["T154","T155","T156","T157","TIA-S814","TIA-S815"],"3vt2jh":["T154","T155","T156","T157","TIA-S814","TIA-S815"],"1bvjf30":["T179","T180"],"1aswogt":["T179","T180"],"3m5nz":["T179","T180"],"b9f8ol":["T179","T180"],"1w58hc3":["T179","T180"],"1jd7811":["T179","T180"],"1yb78br":["T179","T180"],"ovxsd":["T179","T180"],"ql38dr":["T179","T180"],"rbb1e9":["T179","T180"],"ctvxbj":["T179","T180"],"18vp185":["T179","T180"],"33f2fv":["T179","T180","T323","T324","T325"],"13crtkd":["T179","T180","T323","T324","T325"],"88nt5b":["T179","T180","T323","T324","T325"],"y7a991":["T181","T182"],"18zt09b":["T181","T182"],"btqp64":["T181","T182"],"1t06y2r":["T181","T182"],"wzavvp":["T181","T182"],"n87iwf":["T181","T182"],"84xind":["T181","T182"],"fa1ilz":["T181","T182"],"xbedix":["T181","T182"],"16f6tp2":["T181","T182"],"173q7e9":["T181","T182"],"1r3joi7":["T181","T182"],"8cwczx":["T181","T182"],"pmxd9f":["T181","T182"],"g8tkcl":["T181","T182"],"1cw3bks":["T181","T182"],"1iwe6k3":["T181","T182"],"142riut":["T181","T182"],"jjy1rz":["T181","T182"],"einl2x":["T181","T182"],"gx4jqf":["T181","T182"],"1huvjhx":["T181","T182","T406","T407"],"ra3i83":["T181","T182","T406","T407"],"1744rop":["T181","T182"],"1dmaxan":["T181","T182"],"dqk5dd":["T181","T182"],"egmwbo":["T181","T182","T406","T407"],"h347w":["T181","T182"],"1lsom74":["T181","T182"],"1c8dtvw":["T181","T182"],"3xzf6l":["T183","T184","T185"],"1sj0syz":["T183","T184","T185"],"1v59sad":["T183","T184","T185"],"1qgivz1":["T183","T184","T185"],"zca41f":["T183","T184","T185"],"1nmnmwx":["T183","T184","T185"],"3q0eiv":["T183","T184","T185"],"i4of15":["T183","T184","T185"],"1oh0f9j":["T183","T184","T185"],"6oyj59":["T183","T184","T185"],"9nd5nx":["T183","T184","T185"],"20f8iz":["T183","T184","T185"],"xwrdlp":["T183","T184","T185"],"11rpx6n":["T183","T184","T185"],"14614jx":["T183","T184","T185","T521","T522"],"13pgb2j":["T183","T184","T185","T521","T522"],"1xqawuh":["T183","T184","T185","T521","T522"],"ox3drh":["T186","T187"],"p21fy3":["T186","T187"],"70z2gt":["T186","T187"],"1uhswqr":["T186","T187"],"i9xkz1":["T186","T187"],"y2w8kr":["T186","T187"],"ykd8al":["T186","T187"],"j6cbd7":["T186","T187"],"vtodet":["T186","T187"],"sx96l7":["T186","T187"],"p09ir1":["T186","T187"],"ew5lmd":["T186","T187"],"73bly3":["T186","T187"],"9y3nol":["T186","T187"],"uyx30z":["T186","T187"],"dmvmkt":["T188"],"94484f":["T188"],"pydx45":["T188"],"x76ulr":["T188"],"1cunve1":["T188"],"f71gtz":["T188"],"1d8qt3t":["T188"],"1i3qdgz":["T188"],"ovtuxl":["T188"],"5trlof":["T188"],"1tahvi9":["T188"],"1x3zrgp":["T189"],"a03h9n":["T189"],"dmrzw6":["T189"],"4odcet":["T189"],"12h7637":["T189"],"1qjkhhl":["T189"],"1ax910w":["T189"],"1t071r7":["T189"],"11bbfh1":["T189"],"vhu29e":["T189"],"1qz2mh5":["T189"],"1a74civ":["T189"],"104554l":["T190","T191"],"1qgdvjv":["T190","T191"],"1ngwvl9":["T190","T191"],"1fixdvn":["T190","T191"],"12u0e5":["T190","T191"],"qpmour":["T190","T191"],"10nbx05":["T190","T191"],"1slb00l":["T190","T191"],"1jyjekj":["T190","T191"],"1ggl0rx":["T190","T191"],"19tobdf":["T190","T191"],"1bv66pp":["T190","T191"],"u2v1y3":["T190","T191"],"2iuwzh":["T190","T191"],"52g6ab":["T190","T191"],"1gxa3ql":["T190","T191"],"15wm7pf":["T190","T191"],"1syfm1x":["T190","T191"],"15uff0j":["T190","T191"],"tbwtbh":["T190","T191"],"dmd8q3":["T190","T191"],"1ref5kl":["T190","T191"],"yq8bjf":["T190","T191"],"1obbbh9":["T190","T191"],"1voydn9":["T192","T193","T194"],"ufkrjb":["T192","T193","T194"],"1219q8d":["T192","T193","T194"],"1tfe12r":["T192","T193","T194"],"1ka5st":["T192","T193","T194"],"og5jej":["T192","T193","T194"],"wmt8op":["S947","S948","S949","S950","T192","T193","T194","T662","T663","T664","T665","TIA-S873","TIA-S903","TIA-S904"],"1aspudv":["T192","T193","T194"],"1hul4bx":["T192","T193","T194"],"15caapv":["T192","T193","T194"],"1w7nig5":["T192","T193","T194"],"1mibyw3":["T192","T193","T194","T206","T207"],"myfrm5":["T192","T193","T194","T206","T207"],"srbjpn":["T192","T193","T194","T206","T207"],"1tiko6l":["T195","T196","T197"],"1la7brv":["T195","T196","T197"],"mep8il":["T195","T196","T197"],"1cfpjp3":["T195","T196","T197"],"16rh3td":["T195","T196","T197"],"1n4j3ov":["T195","T196","T197"],"157uf4d":["T195","T196","T197"],"1vtgz17":["T195","T196","T197"],"mwibip":["T195","T196","T197"],"1pszsbb":["T195","T196","T197"],"ppri6h":["T195","T196","T197"],"1v2a6n3":["T195","T196","T197"],"18njl09":["T195","T196","T197"],"61psw7":["T195","T196","T197"],"yb5and":["T195","T196","T197","T280","T281","TIA-S812","TIA-S813"],"1gpg26n":["T195","T196","T197","T280","T281","TIA-S812","TIA-S813"],"1e69wkx":["T195","T196","T197","T280","T281","TIA-S812","TIA-S813"],"1pgha9z":["T198","T199"],"jpk7ud":["T198","T199"],"pu96ln":["T198","T199"],"1bfyjkt":["T198","T199"],"1qan4m1":["T198","T199"],"g33wbv":["T198","T199"],"16trvg5":["T198","T199"],"ky19qb":["T198","T199"],"1ei7wya":["T200","T201","T202","T203"],"1ef8pwe":["T200","T201","T202","T203"],"bmt4ma":["T200","T201","T202","T203"],"1nk02ci":["T200","T201","T202","T203"],"a4nz8t":["T200","T201","T202","T203"],"15so3sq":["T200","T201","T202","T203"],"u5bloe":["T200","T201","T202","T203"],"6wg12v":["T200","T201","T202","T203"],"rr8dpw":["T200","T201","T202","T203"],"jvfles":["T200","T201","T202","T203"],"w0ft90":["T200","T201","T202","T203"],"y7lzdg":["T200","T201","T202","T203"],"fqvpeo":["T200","T201","T202","T203"],"5fw2h3":["T200","T201","T202","T203"],"14vhavw":["T200","T201","T202","T203"],"5g1umc":["T200","T201","T202","T203"],"7zlms5":["T200","T201","T202","T203"],"ddn81m":["T200","T201","T202","T203"],"1bl53l2":["T200","T201","T202","T203"],"1ao6evx":["T200","T201","T202","T203"],"wp92q3":["T200","T201","T202","T203"],"q2bbaa":["T200","T201","T202","T203"],"1dbm7er":["T200","T201","T202","T203"],"karuvd":["T200","T201","T202","T203"],"19wjpqm":["T200","T201","T202","T203"],"1e4sk2n":["T200","T201","T202","T203"],"15ejhwl":["T200","T201","T202","T203"],"zd4xbg":["T200","T201","T202","T203"],"iyp9vx":["T200","T201","T202","T203"],"1n36wav":["T200","T201","T202","T203"],"1dk7258":["T200","T201","T202","T203"],"1p4eid":["T200","T201","T202","T203"],"uvp4fr":["T200","T201","T202","T203"],"lkn6fu":["T200","T201","T202","T203"],"1lgjw3v":["T200","T201","T202","T203"],"glafvl":["T200","T201","T202","T203"],"1dxmm6u":["T200","T201","T202","T203"],"1tldelj":["T200","T201","T202","T203"],"1j0fsy5":["T200","T201","T202","T203"],"10ofbq9":["T200","T201","T202","T203"],"th8ewz":["T200","T201","T202","T203"],"dbl900":["T200","T201","T202","T203"],"difhtt":["T200","T201","T202","T203"],"r6o9bv":["T200","T201","T202","T203"],"jyk6nq":["T200","T201","T202","T203","T204","T205","T311","T625","T626"],"10wffj":["T200","T201","T202","T203","T204","T205","T311","T625","T626"],"a3jgho":["T200","T201","T202","T203"],"1lutv4c":["T200","T201","T202","T203"],"q60044":["N260161","N260162","N260180","N260181","N260182","T073","T200","T201","T202","T203","T204","T205","T311","T345","T625","T626"],"njqxot":["T200","T201","T202","T203"],"lss7vz":["T200","T201","T202","T203"],"8iq3xn":["T200","T201","T202","T203"],"c0axwp":["T200","T201","T202","T203"],"b95yoh":["T204","T205"],"w0xxm6":["T204","T205"],"1285m1u":["T204","T205"],"1dl0xkz":["T204","T205"],"1ilisjt":["T204","T205"],"h74172":["T204","T205"],"lvl5q0":["T204","T205","TIA-S848","TIA-S849"],"18n4f40":["T204","T205","TIA-S848","TIA-S849"],"1xoz1e1":["T204","T205"],"9njkmz":["T204","T205"],"3u3w48":["T204","T205"],"aoyyqn":["T204","T205"],"1oq43r1":["T204","T205"],"62gfwq":["T204","T205"],"1kqecyk":["T204","T205","T311"],"lja8zo":["T204","T205","T311"],"1a4oml1":["T204","T205","T311"],"ueji2j":["T206","T207"],"hogu1":["T206","T207"],"1pzd3pr":["T206","T207"],"1pboguh":["T206","T207"],"1ouvrx3":["T206","T207"],"n3xus5":["T206","T207"],"1jxiziv":["T206","T207"],"1lkmxep":["T206","T207"],"ima7tz":["T206","T207"],"af6ddl":["T206","T207"],"mg9jm9":["T208"],"87ev7r":["T208"],"kpnxb5":["T208"],"k7j6lb":["T208"],"1i36leh":["T208"],"1j195z3":["T208"],"78poe9":["T208"],"a7n87h":["T209"],"13h1fdz":["T209"],"46pmyp":["T209"],"1rkx1kv":["T209"],"1yjclbt":["T209","T563","T564","TIA-S870","TIA-S871"],"1wm1tlr":["T209","TIA-S870","TIA-S871"],"kch9d":["T209","TIA-S870","TIA-S871"],"17h1g55":["T210","T403","T526","T527","T528","T565"],"v6b71n":["T210"],"aqjp39":["T210"],"1r2pmuz":["T210"],"gbv7gt":["T210"],"1qwsx21":["T210"],"rrzo6n":["T210"],"1boadwp":["T210"],"1jt5647":["T210"],"1yilnw9":["T210"],"74ajfj":["T210"],"1pu9fa9":["T210"],"16q3l4p":["T211","T212","T213"],"1dwcmrb":["T211","T212","T213"],"8sgs0v":["T211","T212","T213"],"1u716zh":["T211","T212","T213"],"dpk583":["T211","T212","T213"],"18hdppx":["T211","T212","T213"],"da2sdd":["T211","T212","T213"],"trjnc9":["T211","T212","T213"],"6uf8vv":["T211","T212","T213"],"pp57r9":["T211","T212","T213"],"1u9gpo3":["T211","T212","T213"],"1mh00cj":["T211","T212","T213"],"1m0wd0p":["T211","T212","T213"],"39osi7":["T211","T212","T213"],"xeg4j5":["T211","T212","T213"],"1c5nhsv":["S951","S952","T211","T212","T213","T623","T624"],"7nhkrd":["S951","S952","T211","T212","T213","T623","T624"],"svsrpj":["S951","S952","T211","T212","T213","T623","T624"],"vow87p":["T214"],"1pf6wr":["T214"],"7adsvl":["T214"],"1a7a69j":["T214"],"1ejnucp":["T214"],"dc9jh":["T214"],"1eiwch3":["T214"],"1icof41":["T214"],"10k6ibj":["T214"],"135vncx":["T214","T233","T234","T235","T237","T238","T484","TIA-S860","TIA-S935","TIA-S936","TIA-S937"],"usujuv":["T214","T233","T234","T235","T237","T238","T484","TIA-S860","TIA-S935","TIA-S936","TIA-S937"],"rnor6h":["T214","T233","T234","T235","T237","T238","T484","TIA-S860","TIA-S935","TIA-S936","TIA-S937"],"4ge9cl":["T280","T281","T282"],"25q7yr":["T280","T281","T282"],"hrw1v1":["T282"],"bfwbr7":["T282"],"4vwhut":["T282"],"8rvg59":["T280","T281","T282"],"71bg5f":["T282"],"1bnm3l9":["T282"],"tlnei3":["T282"],"1nut24d":["T282"],"ozxz9v":["T282"],"kvz0wl":["T282"],"1tsthy9":["T274","T275","T276","T309","T310"],"j1q5wj":["T274","T275","T276","T309","T310"],"vh9ea5":["T274","T275","T276","T309","T310"],"1ifkkuj":["T274","T275","T276","T309","T310"],"pivh4d":["T274","T275","T276","T309","T310"],"9501hf":["T274","T275","T276","T309","T310"],"1ywl1lx":["T274","T275","T276","T309","T310"],"7t9ud1":["T311"],"18kafjr":["T311"],"1ogc5zg":["T311"],"fxvo8k":["T311"],"xfbls5":["T311"],"1ldoeju":["T311"],"sj0wfi":["T311"],"frsspz":["T311"],"6f1qn2":["T312"],"1751eie":["T312"],"kzxqny":["T312"],"1g0x3la":["T312"],"1or33ag":["T312"],"pp35o":["T312"],"19lw3t4":["T312"],"ax16ed":["T313","T314"],"1tga1mc":["T313","T314"],"1kwj67j":["T313","T314"],"5buxnl":["T313","T314"],"1sbudge":["T313","T314"],"8rdkgi":["T313","T314"],"15njguu":["T313","T314"],"bqxjlh":["T313","T314"],"2msqlv":["T313","T314"],"1sg9754":["T313","T314"],"y8mu0g":["T313","T314"],"17iiuh0":["T315","T359"],"1k8kzzs":["T315","T359"],"5zi1qk":["T315","T359"],"1q2jprs":["T315","T359"],"6tigvd":["T315","T359"],"11l2atr":["T315","T359"],"ba8a9d":["T315","T359"],"mn4hv9":["T316","T317"],"e6ni4n":["T316","T317"],"1fkfwvh":["T316","T317"],"15z0glh":["T316","T317"],"1pw896v":["T316","T317"],"yjg2r1":["T316","T317"],"i7xyp7":["T316","T317"],"v7k90d":["T316","T317"],"fdhdfj":["T316","T317"],"g0r7f9":["T318"],"1uw5ias":["T318"],"1blfwhr":["T318"],"edvzjl":["T318"],"15zb632":["T318"],"s7a4n6":["T318"],"gp8jpi":["T318"],"1jvrj7p":["T318"],"8rjkxv":["T318"],"iurajc":["T318"],"1621rz4":["T318"],"b8nfh":["T319","T320","T321","TIA-S838","TIA-S839","TIA-S840"],"7ld1an":["T319","T320","T321","TIA-S838","TIA-S839","TIA-S840"],"12h2jpx":["T319","T320","T321","TIA-S838","TIA-S839","TIA-S840"],"6an1z5":["T319","T320","T321","TIA-S838","TIA-S839","TIA-S840"],"dhktx7":["T319","T320","T321","TIA-S838","TIA-S839","TIA-S840"],"4uwtit":["T319","T320","T321"],"qtzwg3":["T319","T320","T321"],"aaesh1":["T319","T320","T321"],"z3m7jb":["T319","T320","T321"],"12n8npd":["T319","T320","T321"],"akpain":["T319","T320","T321"],"1irhr2d":["T319","T320","T321"],"keouh":["T322","TIA-S921","TIA-S922","TIA-S923"],"7227n7":["T322","TIA-S921","TIA-S922","TIA-S923"],"1pn19d":["T322"],"sexn2o":["T322"],"1wdrry8":["T322"],"wi39kk":["T322"],"1x45cq8":["T322"],"rfxqg5":["T322","TIA-S921","TIA-S922","TIA-S923"],"1812xhz":["T322"],"navxte":["T322"],"nwkkna":["T322"],"oy532m":["T322"],"1wcvp3y":["T322"],"1586kr1":["T322"],"uak9g":["T322"],"12gkfik":["T322"],"1r7l9n4":["T322"],"nhql3w":["T322"],"nr30y":["T322"],"zhamau":["T322"],"1aa373i":["T322"],"17y1ku6":["T322"],"1pbjhqc":["T322"],"184v548":["T322"],"vqdd5w":["T322"],"1plx1ul":["T323","T324","T325"],"1pyy6kv":["T323","T324","T325"],"42pnpx":["T323","T324","T325"],"1xr9kxl":["T323","T324","T325"],"k547ir":["T323","T324","T325"],"1k0iwe6":["T323","T324","T325","TIA-S841","TIA-S842","TIA-S843"],"ciupal":["T323","T324","T325"],"dwn51b":["T323","T324","T325"],"u4y3d1":["T323","T324","T325"],"8kwyyb":["T323","T324","T325"],"1jcjuph":["T323","T324","T325"],"14mdfjr":["T323","T324","T325"],"cakbb":["T323","T324","T325"],"1uks5t9":["T323","T324","T325"],"13rlzdb":["T323","T324","T325"],"1277dgx":["T323","T324","T325"],"1lg9zpr":["T323","T324","T325"],"1bsbled":["T323","T324","T325"],"jkai30":["T323","T324","T325"],"1dyrgpo":["T323","T324","T325"],"wai99k":["T323","T324","T325"],"1hha5wk":["T323","T324","T325"],"jted78":["T323","T324","T325"],"1w204kt":["T326","T327"],"uqi4jn":["T326","T327"],"1xceoc5":["T326","T327"],"fmqwyz":["T326","T327"],"1d78l5h":["T326","T327"],"afq1zn":["T326","T327"],"ao6lvh":["T326","T327"],"9avtvh":["T326","T327"],"joqtxv":["T326","T327"],"1xdlm4t":["T326","T327"],"1r4hwv3":["T326","T327"],"4cydwx":["T326","T327"],"4q2l73":["T326","T327"],"fe1cvl":["T326","T327"],"1rxio3z":["T326","T327"],"1ufdf9x":["T326","T327"],"qfwjah":["N260161","N260162","N260180","N260181","N260182","N260186","T326","T327","TIA-S868","TIA-S869"],"1qu7fmv":["T326","T327","TIA-S868","TIA-S869"],"1jenqex":["T326","T327"],"fctk2v":["T326","T327"],"a0ehmh":["T326","T327"],"1kx1qxf":["T326","T327"],"aqw6b5":["T328","T329"],"1do7jym":["T328","T329"],"jossle":["T328","T329"],"1yvgdr8":["T328","T329","T523","T524","T525"],"ftnr4k":["T328","T329"],"sbhk49":["T330","T331","T332","T333","T334"],"1y8r6gz":["T330","T331","T332","T333","T334"],"1mnlzpt":["T330","T331","T332","T333","T334"],"w1lq8b":["T330","T331","T332","T333","T334"],"1w0hh2x":["T330","T331","T332","T333","T334"],"n5s4pv":["T330","T331","T332","T333","T334"],"1hm5wld":["T330","T331","T332","T333","T334"],"q96cz1":["T330","T331","T332","T333","T334"],"1243xjj":["T330","T331","T332","T333","T334"],"bcaqj5":["T330","T331","T332","T333","T334","T473","T474","T475"],"tg4euo":["T330","T331","T332","T333","T334","T473","T474","T475"],"kpju3s":["T330","T331","T332","T333","T334"],"1xku6gk":["T330","T331","T332","T333","T334"],"n4swq8":["T330","T331","T332","T333","T334"],"14pgzss":["T330","T331","T332","T333","T334"],"xpktl8":["T330","T331","T332","T333","T334"],"dmi4hy":["T330","T331","T332","T333","T334","T473","T474","T475"],"17fon2i":["T330","T331","T332","T333","T334"],"3ndh2y":["T330","T331","T332","T333","T334"],"1m1am2i":["T330","T331","T332","T333","T334"],"a0860q":["T330","T331","T332","T333","T334"],"11wrpt2":["T330","T331","T332","T333","T334"],"1c88p3g":["T330","T331","T332","T333","T334"],"1wxvwqw":["T330","T331","T332","T333","T334"],"mskg90":["T330","T331","T332","T333","T334"],"1vc6ajk":["T330","T331","T332","T333","T334"],"rjhsp4":["T330","T331","T332","T333","T334"],"11n9tmv":["T330","T331","T332","T333","T334"],"ggpr4p":["T330","T331","T332","T333","T334"],"12blgc3":["T330","T331","T332","T333","T334"],"1t01n6t":["T330","T331","T332","T333","T334"],"2sfkgj":["T330","T331","T332","T333","T334"],"1gn7j01":["T330","T331","T332","T333","T334"],"zuiba5":["T335","T336"],"5ev4bn":["T335","T336"],"nx1ob1":["T335","T336"],"179sfkb":["T335","T336"],"19ywa15":["T337","T338","T339","T368","T369","T370","T476","T477","T478","T479","TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"3nvfnr":["T337","T338","T339"],"z1ldsl":["T337","T338","T339"],"1db78x3":["T337","T338","T339"],"a6bg5p":["T337","T338","T339"],"16oghah":["T337","T338","T339"],"q0rcmz":["T337","T338","T339"],"6174eh":["T337","T338","T339"],"1tdvfkz":["T337","T338","T339"],"nmr2w9":["T337","T338","T339","TIA-S905","TIA-S906"],"1e1hxtf":["T337","T338","T339"],"1egcsk1":["T337","T338","T339"],"ivvjqd":["T337","T338","T339","T591","T592","T593"],"intmsn":["T337","T338","T339"],"2t4eq0":["T337","T338","T339"],"izrvm7":["T337","T338","T339"],"cxhshd":["T337","T338","T339"],"1vcoxvz":["T337","T338","T339"],"ougwph":["T337","T338","T339"],"gk3zuu":["T337","T338","T339"],"134lxq9":["T337","T338","T339"],"19ueyf3":["T337","T338","T339"],"wt55xd":["T337","T338","T339"],"8os1rv":["T337","T338","T339"],"bjpv15":["T337","T338","T339"],"i8rzbb":["T337","T338","T339"],"1hmq6nh":["T337","T338","T339"],"tw4lj8":["T337","T338","T339"],"x7ouqo":["T337","T338","T339"],"128ohqg":["T337","T338","T339"],"1y74gi7":["T355","T356","T357","T358"],"xhtl12":["T355","T356","T357","T358"],"ulowb6":["T355","T356","T357","T358"],"m2r1m2":["T355","T356","T357","T358"],"13gp8ei":["T355","T356","T357","T358"],"1hx4271":["T355","T356","T357","T358"],"12ese00":["T355","T356","T357","T358"],"88poy8":["T355","T356","T357","T358"],"uwnbus":["T355","T356","T357","T358"],"1fdfa5c":["T355","T356","T357","T358"],"xzeama":["T355","T356","T357","T358"],"qwgseu":["T355","T356","T357","T358"],"12ick0u":["T355","T356","T357","T358"],"ww20zy":["T355","T356","T357","T358"],"1jam3oo":["T355","T356","T357","T358"],"1ku5qpo":["T355","T356","T357","T358"],"m8t9mw":["T355","T356","T357","T358"],"nvf3id":["T360","T361","T362"],"14dhn1v":["T360","T361","T362"],"3s3bc1":["T360","T361","T362"],"1j2xw3z":["T360","T361","T362"],"1tuz33l":["T360","T361","T362"],"kynbeb":["T360","T361","T362"],"gt34gt":["T360","T361","T362"],"nmc1dn":["T360","T361","T362"],"1xawhx1":["T360","T361","T362","TIA-S766"],"1u41lzb":["T360","T361","T362"],"2rh6yx":["T360","T361","T362"],"1oig1cn":["T360","T361","T362"],"p5fsw5":["T360","T361","T362"],"1tgdhh7":["T360","T361","T362"],"yjuax9":["T360","T361","T362"],"1ahzbdt":["T360","T361","T362"],"1s37pcf":["T360","T361","T362"],"ka5rg1":["T360","T361","T362"],"1vxq81f":["T360","T361","T362"],"zx9nz1":["T360","T361","T362"],"398at7":["T360","T361","T362"],"18brg9h":["T360","T361","T362"],"1a7g1aj":["T360","T361","T362"],"oei5ml":["T360","T361","T362"],"1lnc8cv":["T360","T361","T362"],"10y7dvt":["T360","T361","T362"],"mbayxj":["T360","T361","T362"],"1sdz8eh":["T363","T364"],"1srnjdn":["T363","T364"],"q5cip1":["T363","T364"],"pgdeab":["T363","T364"],"ptaa5p":["T363","T364"],"j5kpab":["T363","T364"],"npatwl":["T363","T364"],"19i1v1t":["T365","T366","T367","T514","T515","T660","T661"],"17nlqgf":["T365","T366","T367"],"5f94z0":["T365","T366","T367"],"16zc530":["T365","T366","T367"],"jvw6pw":["T365","T366","T367"],"2xqrs8":["T365","T366","T367"],"fe53dw":["T365","T366","T367"],"19i6cbu":["T365","T366","T367","TIA-S847"],"z65j4m":["T365","T366","T367"],"mz49f6":["T365","T366","T367"],"1svexsa":["T365","T366","T367"],"he5izu":["T365","T366","T367"],"tskzm0":["T365","T366","T367","TIA-S847"],"1xp5qkw":["T365","T366","T367"],"vrm29s":["T365","T366","T367"],"x3wxo4":["T365","T366","T367"],"1au8vow":["T365","T366","T367"],"2fh40i":["T365","T366","T367"],"wrwiqy":["T365","T366","T367"],"i5dk22":["T365","T366","T367"],"1w0xyyn":["T368","T369","T370"],"an0fnt":["T368","T369","T370"],"1witvx7":["T368","T369","T370"],"1c88b6t":["T368","T369","T370"],"18v6idv":["T368","T369","T370"],"14fvc35":["T368","T369","T370"],"uto5dz":["T368","T369","T370"],"xinb1x":["T368","T369","T370"],"1e8f6p7":["T368","T369","T370"],"4arxy5":["T368","T369","T370"],"1ja5shx":["T368","T369","T370"],"1xjjyz3":["T368","T369","T370"],"1073zwp":["T368","T369","T370"],"12uxr6f":["T368","T369","T370"],"ao3uch":["T368","T369","T370"],"1s3u63r":["T368","T369","T370"],"xxlx4p":["T368","T369","T370"],"9hloyh":["T371","T372","T373","T470","T471","T472"],"1nfzc7n":["T371","T372","T373"],"7hzd3c":["T371","T372","T373"],"gvwwsw":["T371","T372","T373"],"2z9dr5":["T371","T372","T373"],"141g6n2":["T371","T372","T373"],"mg7t8y":["T371","T372","T373"],"m9z3gk":["T371","T372","T373"],"qizjxw":["T371","T372","T373"],"1khykit":["T374","T375"],"1whl0zv":["T374","T375"],"d60e0x":["T374","T375"],"1v2g8av":["T374","T375"],"as63dl":["T374","T375"],"fzag91":["T374","T375"],"1hf083z":["T374","T375"],"ioozt5":["T374","T375"],"1v11c0n":["T374","T375"],"1qglv1d":["T374","T375"],"1gv2fdz":["T374","T375"],"1ciebjt":["T374","T375"],"1t8xai9":["T392","T393","T394"],"1eg9zrz":["T392","T393","T394"],"r7zcih":["T392","T393","T394"],"h58ic1":["T392","T393","T394"],"1vusaxj":["T392","T393","T394"],"149cvwt":["T392","T393","T394","T467","T468","T469"],"8p3wjb":["T392","T393","T394","T618"],"pam9x5":["T392","T393","T394","T618"],"1ecwso3":["T392","T393","T394","T618"],"gtr5hh":["T392","T393","T394"],"1nr7w6r":["T392","T393","T394"],"5f24i9":["T392","T393","T394"],"1cut1ux":["T392","T393","T394","T618"],"3paktj":["T392","T393","T394","T618"],"vm4w59":["T392","T393","T394","T618"],"xj7g4b":["T392","T393","T394"],"812gd":["T392","T393","T394"],"odmz9r":["T392","T393","T394"],"hz3jvh":["T392","T393","T394","T618","TIA-S847"],"1lyeh5b":["T392","T393","T394","T618"],"1ghatbl":["T392","T393","T394"],"1n803yn":["T392","T393","T394"],"1eoob2t":["T392","T393","T394"],"1xe81bl":["T269","T270","T271","T392","T393","T394","T618"],"1ksdez3":["T392","T393","T394"],"85vj01":["T392","T393","T394"],"16gurjf":["T392","T393","T394"],"3tq6o1":["T395","T396","T397"],"gzby5n":["T395","T396","T397"],"tj0b8p":["T395","T396","T397"],"169knhl":["T395","T396","T397"],"8d8w3n":["T395","T396","T397"],"1wy9z8w":["T395","T396","T397"],"kibmnw":["T395","T396","T397"],"1vt7yo8":["T395","T396","T397"],"1bggi4w":["T395","T396","T397"],"1gek7cu":["T395","T396","T397"],"1tg781a":["T395","T396","T397"],"1pultmm":["T395","T396","T397"],"v13caa":["T395","T396","T397"],"ojhf4w":["T395","T396","T397"],"ht7ccs":["T395","T396","T397"],"jtt0c":["T395","T396","T397"],"13yx6j9":["T398","T399"],"1a0gkdv":["T398","T399"],"n8a0m7":["T398","T399"],"9hjppx":["T398","T399"],"97rsxj":["T398","T399"],"bjr0j5":["T398","T399"],"hipb97":["T398","T399"],"1syfr5l":["T398","T399"],"1ad0brj":["T398","T399"],"lyhtj9":["T398","T399"],"4w5o7b":["T398","T399"],"1e47klh":["T398","T399"],"1wpbtkj":["T398","T399"],"rae7qt":["T398","T399"],"1q2t1fb":["T398","T399"],"s8f2u1":["T398","T399"],"cdavrb":["T398","T399"],"cc771p":["T398","T399"],"1b1xg7d":["T400","T401","T402"],"x05dlf":["T400","T401","T402"],"1szlagh":["T400","T401","T402"],"13nxv4h":["T400","T401","T402"],"w3gz7v":["T400","T401","T402"],"13kiv25":["T400","T401","T402"],"16fxp3v":["T400","T401","T402"],"1328xpp":["T400","T401","T402"],"1e0u49b":["T400","T401","T402"],"1s6hq0p":["T400","T401","T402"],"hlk97r":["T400","T401","T402"],"1wue8y5":["T400","T401","T402"],"y2g8tl":["T403","T465","T466","T565"],"1n4pmck":["T403","T565"],"kxz628":["T403"],"1uc5dzo":["T403"],"2zvuf8":["T403"],"1h4b0w0":["T403"],"1yfv5hw":["T403"],"vi21g":["T403"],"1gt2jb9":["T403"],"nshsdu":["T403","T565"],"ikmiwi":["T403"],"1h31zwa":["T403"],"vcgezq":["T403"],"1fyjcg6":["T403"],"1rkhdda":["T403"],"1lt6ms2":["T403"],"1h7vdn7":["T403"],"uvxw1o":["T403"],"l8orow":["T403"],"3jtna0":["T403"],"hqp82c":["T403"],"vexty0":["T403"],"l237zk":["T403"],"17ruvbt":["T403"],"124ck65":["T403","T572","T573","T574","T575","T601","T602","T603","T604"],"1thrd8f":["T403"],"lvzotd":["T403"],"1tzjb7r":["T403"],"1d9rxi5":["T403"],"1o3n7wq":["T403"],"1kg6f9l":["T403"],"4yp707":["T403"],"15127ht":["T403"],"103wnqz":["T403"],"1uenzs":["T403"],"1kplovz":["T403","T526","T527","T528","T565"],"1fisfkl":["T403"],"6jesoi":["T403"],"42j1y5":["T403","T526","T527","T528","T565"],"uauken":["T403"],"1jaosb8":["T403"],"18drpex":["T403"],"kjdh5a":["T403"],"94dwzd":["T404","T405"],"1a6jm2n":["T404","T405"],"1tedq5h":["T404","T405"],"11f60zf":["T404","T405"],"ltm36t":["T404","T405"],"3sgw07":["T404","T405"],"po41j5":["T404","T405"],"1li6c55":["T404","T405"],"srt4qn":["T404","T405"],"9we852":["T404","T405"],"xv3idm":["T404","T405"],"1412vje":["T404","T405"],"1tbns5m":["T404","T405"],"14atl2u":["T404","T405"],"19pgacc":["T404","T405"],"l1759k":["T404","T405"],"1qwg678":["T404","T405"],"1gc7904":["T404","T405"],"kbkexl":["T404","T405","T476","T477","T478","T479","TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"1jqphon":["T404","T405","T476","T477","T478","T479","TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"1hba48d":["T404","T405","T476","T477","T478","T479","TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"pvefpd":["T406","T407"],"1tuwsdo":["T406","T407"],"uc3arp":["T406","T407"],"15mpyi0":["T406","T407"],"z1ayec":["T406","T407"],"q2j4f6":["T406","T407"],"1yca6po":["T406","T407"],"1fxeyme":["T406","T407"],"l9aqmv":["T406","T407"],"1gwixq":["T406","T407"],"1lhw5xq":["T406","T407"],"vvoltg":["T406","T407"],"9eb2sm":["T406","T407"],"and0gh":["T406","T407"],"6py5z8":["T406","T407"],"zm60io":["T406","T407"],"9wdahi":["T406","T407"],"129ef4w":["T406","T407"],"1wvd2cj":["T406","T407"],"1mv38jz":["T406","T407"],"9suaoy":["T406","T407"],"d76ews":["T406","T407"],"u790k3":["T406","T407"],"z58zsv":["T406","T407"],"1529ypp":["T406","T407"],"lh9b24":["T406","T407"],"wa31hk":["T406","T407"],"1ln3cg4":["T406","T407"],"10w9zqs":["T406","T407"],"sqn442":["T406","T407"],"j2pfk2":["T406","T407"],"8mtt76":["T406","T407"],"1ajyzdq":["T406","T407"],"1m863fk":["T406","T407"],"q95owc":["T406","T407"],"1sp1n30":["T406","T407"],"i41vbl":["T408","T409","T410"],"1m0dkdz":["T408","T409","T410"],"1j2ihut":["T408","T409","T410"],"klpevv":["T408","T409","T410"],"a6htf1":["T408","T409","T410"],"m9g7kx":["T408","T409","T410"],"38ntv":["T408","T409","T410"],"9pizpp":["T408","T409","T410"],"dlmz":["T408","T409","T410"],"165so9d":["T408","T409","T410","T526","T527","T528","TIA-S877"],"9b1xcn":["T408","T409","T410","T526","T527","T528","TIA-S877"],"103a8qx":["T408","T409","T410","T526","T527","T528","TIA-S877"],"1kg9mqt":["T432"],"1y4346n":["T432"],"17uxtm1":["T432"],"rvtjav":["T432"],"jd732x":["T432"],"jhitbz":["T432"],"1t47wht":["T432"],"15ludbj":["T433","T434"],"m12crx":["T433","T434"],"3wt9z7":["T433","T434"],"15w5vz9":["T433","T434"],"14myr65":["T433","T434","T439","T440"],"ul9omf":["T433","T434","T439","T440"],"tkgu69":["T433","T434","T439","T440"],"babqin":["T433","T434","T439","T440"],"izldud":["T433","T434","T439","T440"],"9y1rnv":["T433","T434","T439","T440"],"ptruwt":["T433","T434","T439","T440"],"1bd4nul":["T435","T605","T606"],"1djupkr":["T435","T605","T606"],"1qvy0ml":["T435","T605","T606"],"1asihck":["T435","T605","T606"],"1vlmuw8":["T435","T605","T606"],"q9ysos":["T435","T605","T606"],"cy3y6g":["T435","T605","T606"],"r6y7m3":["T435","T605","T606"],"1i2o64u":["T435","T605","T606"],"1u8drie":["T435","T605","T606"],"1049t5a":["T435","T605","T606"],"nsg6ou":["T435","T605","T606"],"3okbn9":["T435","T605","T606"],"t31uq4":["T435","T605","T606"],"1qwyd28":["T435","T605","T606"],"14afiqc":["T435","T605","T606"],"1ipkuc0":["T435","T605","T606"],"17rpb2e":["T435","T605","T606"],"1gs3zdq":["T435","T605","T606"],"ntmc3q":["T435","T605","T606"],"129sg1y":["T435","T605","T606"],"wsotow":["T435","T605","T606"],"z38ft0":["T435","T605","T606"],"1ekcc80":["T435","T605","T606"],"19bmgyh":["T436","T671","T672","T673"],"wjg70j":["T436","T671","T672","T673"],"l7lc3h":["T436"],"16ojhoz":["T436"],"8feq51":["T436"],"omy52h":["T436","T671","T672","T673"],"1kwn1zz":["T436"],"1hj91zt":["T436"],"1ffda2v":["T436"],"z0xse9":["T436"],"1weiyh3":["T436"],"1fj1nrt":["T436"],"1yvbqhm":["T437"],"3cfarm":["T437"],"xjhcnu":["T437"],"kryhne":["T437"],"1pizy68":["T437"],"4f3jjo":["T437"],"9ktfe8":["T437"],"k3hxqv":["T438"],"i3dfj5":["T438"],"10jskbr":["T438"],"18vpi7t":["T438"],"11dpgyd":["T438"],"m29uij":["T438"],"1e4dz7p":["T438"],"zlwg6r":["T438"],"1e3rncd":["T441","T442","T443"],"dylbmf":["T441","T442","T443"],"1xooif9":["T441","T442","T443"],"1nibxiz":["T441","T442","T443"],"zj6znx":["T441","T442","T443"],"nvhqwl":["T441","T442","T443"],"6sl5tr":["T441","T442","T443"],"42vlmh":["T441","T442","T443"],"1i6gv8n":["T441","T442","T443"],"1eki7kt":["T441","T442","T443"],"1jzdwz7":["T441","T442","T443"],"fiyenp":["T441","T442","T443"],"wcsoyl":["T444","T445"],"x81o5b":["T444","T445"],"1qyig2h":["T444","T445"],"h51tm3":["T444","T445"],"nzur79":["T444","T445"],"1eajv43":["T444","T445"],"1u514vt":["T444","T445"],"adfxq7":["T444","T445"],"11vvp8d":["T444","T445"],"dywxub":["T444","T445"],"g8wk45":["T444","T445"],"1k9j4xt":["T444","T445"],"kw86v7":["T444","T445"],"12jfi3x":["T444","T445"],"vmotpn":["T444","T445"],"11eeqkx":["T444","T445"],"qlow5z":["T444","T445"],"qyj4zt":["T444","T445"],"1jfdqx1":["T446","T447"],"1wbphvr":["T446","T447"],"2frqah":["T446","T447"],"1fgeu3w":["T446","T447"],"120dh6w":["T446","T447"],"hdf9zc":["T446","T447"],"11za1o":["T446","T447"],"ememnc":["T446","T447"],"19j84tl":["T446","T447"],"9zsalz":["T446","T447"],"gtrewu":["T446","T447"],"1i44pry":["T446","T447"],"1e4tq0a":["T446","T447"],"jg3wma":["T446","T447"],"17o6hbm":["T446","T447"],"nz74bd":["T446","T447"],"1byy1po":["T446","T447"],"102m008":["T446","T447"],"1z0mlc8":["T446","T447"],"18drsrg":["T446","T447"],"1jipxt4":["T446","T447"],"y5y00a":["T446","T447"],"1ndp90a":["T446","T447"],"1ufzem6":["T446","T447"],"y1s2w6":["T446","T447"],"dmco4m":["T446","T447"],"1572tck":["T446","T447"],"z9xp58":["T446","T447"],"1n6ulg0":["T446","T447"],"11ch1ss":["T446","T447"],"9tke89":["T446","T447"],"1twectr":["T446","T447"],"1c4namp":["T446","T447"],"18lyw75":["T448","T449","T526","T527","T528","TIA-S895"],"twt6kj":["T448","T449"],"26n1rd":["T448","T449"],"1xdqvm7":["T448","T449"],"1lk23ld":["T448","T449"],"32xifx":["T448","T449"],"1jzidyv":["T448","T449"],"1curmtt":["T448","T449"],"9x4bsf":["T448","T449"],"gcvh7a":["T450","T668","T669","T670"],"cnq8sa":["T450","T668","T669","T670"],"1xrcmce":["T450","T668","T669","T670"],"1trd9c6":["T450","T668","T669","T670"],"gloj9i":["T450","T668","T669","T670"],"19rwwgs":["T450","T668","T669","T670"],"imdq3o":["T450","T668","T669","T670"],"1o494":["T450","T668","T669","T670"],"ukstac":["T450","T668","T669","T670"],"od1kmd":["T450","T668","T669","T670"],"1m4kjbv":["T450","T668","T669","T670"],"kb30fh":["T450","T668","T669","T670"],"1gbpkw5":["T568","T569","T618"],"1452cv7":["T568","T569","T618"],"17m3f9p":["T568","T569","T618"],"1u2tpzb":["T568","T569"],"18mk1up":["T568","T569"],"1uwl9wt":["T568","T569","T618"],"1ardj2b":["T568","T569","T618"],"8r8w9":["T568","T569"],"6dmgvj":["T568","T569"],"1bdicel":["T568","T569","T618"],"1xt153":["T568","T569"],"yh8nfl":["T568","T569"],"155r3td":["T568","T569"],"1v56aaf":["T568","T569"],"18y3muh":["T568","T569","T662","T663","T664","T665"],"1ewhfdp":["T559","T560","T588","T589","T590"],"18mf6mn":["T559","T560","T588","T589","T590"],"525z1h":["T559","T560","T588","T589","T590"],"1mabgdj":["T559","T560","T588","T589","T590"],"b71651":["T559","T560","T588","T589","T590"],"1u21rnv":["T559","T560","T588","T589","T590"],"1ec8bwd":["T559","T560","T588","T589","T590"],"19szcst":["T559","T560","T588","T589","T590"],"1gxlj3":["T559","T560","T588","T589","T590"],"1pmo29x":["T559","T560","T588","T589","T590"],"1yw0dlb":["T559","T560","T588","T589","T590"],"alq8ax":["T559","T560","T588","T589","T590"],"nzej87":["T559","T560","T588","T589","T590"],"6o6pe5":["T559","T560","T588","T589","T590"],"13nqt4f":["T559","T560","T588","T589","T590"],"i8gbal":["T559","T560","T588","T589","T590"],"11iaimb":["T559","T560","T588","T589","T590"],"eni6ud":["T559","T560","T588","T589","T590"],"1pwrrh3":["T559","T560","T588","T589","T590"],"btf08h":["T559","T560","T588","T589","T590"],"qhj45r":["T559","T560","T588","T589","T590"],"1wy3trt":["T591","T592","T593"],"1pkulr7":["T591","T592","T593"],"k2g1fc":["T591","T592","T593"],"pgcx34":["T591","T592","T593"],"5nbove":["T591","T592","T593"],"7rdj6e":["T591","T592","T593"],"wj8xh0":["T591","T592","T593","T662","T663","T664","T665"],"r1wvms":["T591","T592","T593","T662","T663","T664","T665"],"gxj9i1":["T594","T595"],"7xegzb":["T594","T595"],"lfkecp":["T594","T595"],"vz5vse":["T594","T595"],"1eumpzl":["T594","T595"],"1s0su7z":["T594","T595"],"ijrh5h":["T594","T595"],"1uf2hlv":["T594","T595"],"19r2cmo":["T594","T595"],"1asvuvj":["T594","T595"],"19b15t":["T594","T595"],"1lthlt1":["T594","T595"],"1qcqn6q":["T594","T595"],"l4ujd1":["T594","T595"],"1ofn8mb":["T594","T595"],"155e7r4":["T594","T595"],"7xwq0v":["T594","T595"],"1oiyj69":["T594","T595"],"gqivmt":["S979","S982","T594","T595"],"1izafb7":["S979","S982","T594","T595"],"jq8av0":["S979","S982","T594","T595"],"4v9myt":["T596","T597","T598"],"d5g08z":["T596","T597","T598"],"d2xund":["T596","T597","T598"],"134e5lb":["T596","T597","T598"],"qw65wx":["T596","T597","T598"],"ne793x":["T596","T597","T598"],"1jebjw7":["T596","T597","T598"],"16k76dt":["T596","T597","T598"],"cra0a7":["T596","T597","T598"],"11r5t0p":["T596","T597","T598"],"jx23v3":["T596","T597","T598"],"1c50wmp":["T596","T597","T598"],"1a8xenl":["T599","T600"],"1328dtk":["T599","T600"],"1ob2cvv":["T599","T600"],"1o5l2m5":["T599","T600"],"zuvaiq":["T599","T600"],"bqh5u6":["T599","T600"],"a8y5bu":["T599","T600"],"1q5pkyp":["T599","T600"],"8qri9b":["T599","T600"],"4wup8":["T599","T600"],"16hcu64":["T599","T600"],"th3ix1":["T572","T573","T574","T575","T601","T602","T603","T604"],"tij9r7":["T572","T573","T574","T575","T601","T602","T603","T604"],"1i44g2l":["T572","T573","T574","T575","T601","T602","T603","T604"],"1yv8et7":["T572","T573","T574","T575","T601","T602","T603","T604"],"dy0vyl":["T572","T573","T574","T575","T601","T602","T603","T604"],"14ziwbz":["T572","T573","T574","T575","T601","T602","T603","T604"],"1nhkbr5":["T572","T573","T574","T575","T601","T602","T603","T604"],"ul1slz":["T572","T573","T574","T575","T601","T602","T603","T604"],"ftpart":["T572","T573","T574","T575","T601","T602","T603","T604"],"1vwh9ef":["T572","T573","T574","T575","T601","T602","T603","T604"],"1cknpa5":["T572","T573","T574","T575","T601","T602","T603","T604"],"1z0k1ff":["T572","T573","T574","T575","T601","T602","T603","T604"],"1jcj571":["T572","T573","T574","T575","T601","T602","T603","T604"],"1fxz7jj":["T572","T573","T574","T575","T601","T602","T603","T604"],"1jb8mt9":["T572","T573","T574","T575","T601","T602","T603","T604"],"tnvo4b":["T572","T573","T574","T575","T601","T602","T603","T604"],"1cgf8bd":["T572","T573","T574","T575","T601","T602","T603","T604"],"1mgv08l":["T601","T602","T603","T604"],"p9v33n":["T601","T602","T603","T604"],"1eoadgp":["T601","T602","T603","T604"],"1x5mh0p":["T601","T602","T603","T604"],"1ryo7fv":["T601","T602","T603","T604"],"8icc47":["T618"],"gkjrm1":["T618"],"ef6omb":["T618"],"1czk3x5":["T618"],"uh1807":["T618"],"r9tbzh":["T618"],"1ex0u1j":["T618"],"15iv26h":["T618"],"22shk3":["T618"],"1rfklxd":["T618"],"12357zz":["T618"],"843wg5":["T618"],"1x1r8e9":["T618"],"1fxvke3":["T618"],"1wukbpt":["T618","TIA-S847"],"1nhs8ga":["T618"],"11ydj2y":["T618"],"a5ph6y":["T618"],"9vj82u":["T618"],"a8mn96":["T618"],"1r07kb4":["T618"],"1xszxzg":["T618"],"4oflfw":["T618"],"z2wbh8":["T618"],"aomzhj":["T618"],"gp0v9p":["T618"],"1psb91t":["T618"],"1ed08ln":["T618"],"1w159s":["T618"],"n8tqm9":["T618"],"ce6hca":["T618"],"vqaj1v":["T618"],"3lbdkk":["T618"],"zlqi19":["T618"],"xvejxi":["T618"],"g84j1z":["T618"],"16a8nbg":["T618"],"lsmtr9":["T618"],"hai30r":["N260134","N260140","N260141","S982","T340","T341","T342","T343","T344","T352","T618"],"8v99d5":["T619","T620","T621","TIA-S862","TIA-S863"],"1depk8j":["T619","T620","T621"],"q7hky9":["T619","T620","T621"],"jxaodd":["T619","T620","T621"],"ruoqvv":["T619","T620","T621"],"s4hh45":["T619","T620","T621"],"1m09x77":["T619","T620","T621"],"6tx9gh":["T619","T620","T621"],"jcklzz":["T619","T620","T621"],"10cjvxd":["T619","T620","T621"],"5177ob":["T619","T620","T621"],"kmvw45":["T619","T620","T621"],"4tuwcn":["T619","T620","T621"],"k1jnmh":["T619","T620","T621"],"wb5w1z":["T619","T620","T621"],"13nt44t":["T619","T620","T621"],"295hmp":["T619","T620","T621"],"1u0zqyn":["T619","T620","T621"],"x67w01":["T619","T620","T621"],"1caolmj":["T619","T620","T621"],"1n582mh":["T619","T620","T621"],"h0izx3":["T619","T620","T621"],"xcvinx":["T619","T620","T621"],"1n55mb9":["T623","T624"],"15b35l1":["T623","T624"],"e226hb":["T623","T624"],"e6zjex":["T623","T624"],"f1h74n":["T623","T624"],"htomc3":["T623","T624"],"1r6il15":["T623","T624"],"gl4t27":["T623","T624"],"1n8hg0x":["T623","T624"],"1gks8sd":["T625","T626"],"1gg91ib":["T625","T626"],"sfawz4":["T625","T626"],"jc1c74":["T625","T626"],"a9bt3d":["T625","T626"],"1qsk1y1":["T625","T626"],"cknbku":["T625","T626"],"10pjmne":["T625","T626"],"qh0acb":["T625","T626"],"1icd6ko":["T625","T626"],"kozwq0":["T625","T626"],"10ph9c1":["T625","T626"],"on2oi1":["T484","T627","T628","T629","T630"],"1irgn3v":["T627","T628","T629","T630"],"ilmcd9":["T627","T628","T629","T630"],"1viqsjo":["T627","T628","T629","T630"],"1sxr1rw":["T627","T628","T629","T630"],"1ubz6gw":["T627","T628","T629","T630"],"yrpigc":["T627","T628","T629","T630"],"cnjn4x":["T627","T628","T629","T630"],"r12367":["T627","T628","T629","T630"],"oqkusa":["T627","T628","T629","T630"],"rvpzni":["T627","T628","T629","T630"],"1dfro9y":["T627","T628","T629","T630"],"zb582u":["T627","T628","T629","T630"],"kh83y9":["T627","T628","T629","T630"],"18ms7yo":["T627","T628","T629","T630"],"1g2nu68":["T627","T628","T629","T630"],"cqrmk4":["T627","T628","T629","T630"],"17iel0w":["T627","T628","T629","T630"],"18w32c6":["T627","T628","T629","T630"],"1wugdgy":["T627","T628","T629","T630"],"1b1ty4q":["T627","T628","T629","T630"],"18uxbze":["T627","T628","T629","T630"],"14llx7o":["S948","S950","T627","T628","T629","T630","T671","T672","T673","TIA-S766"],"1darjig":["S948","S950","T627","T628","T629","T630","T671","T672","T673","TIA-S766"],"1q7feis":["S948","S950","T627","T628","T629","T630","T671","T672","T673","TIA-S766"],"wr9wff":["T631","T632"],"15chs9t":["T631","T632"],"1vitmqv":["T631","T632"],"1p37bw9":["T631","T632"],"xndek9":["T631","T632"],"5fp8cr":["T631","T632"],"13g6mmt":["T631","T632"],"101cf4z":["T631","T632"],"kwcx1e":["T655","T656"],"15h6zom":["T655","T656"],"yk7b4u":["T655","T656"],"1tamciq":["T655","T656"],"1l2jru6":["T655","T656"],"p3dil5":["T655","T656"],"1dw7ykv":["T655","T656"],"82v8jp":["T655","T656"],"14zdojr":["T655","T656"],"1qtf7ah":["T655","T656"],"1j4xr5f":["T655","T656"],"1pdmamp":["T655","T656"],"3xo32x":["T655","T656"],"w0uhgz":["T655","T656"],"14axvhx":["T655","T656"],"1ggywn7":["T655","T656"],"1oxi3c5":["T655","T656"],"13ysfl3":["T655","T656"],"3b5obx":["T655","T656"],"m0xcbv":["T655","T656"],"2f9m95":["T655","T656"],"1nlofud":["T513","T657","T658"],"15axwck":["T657","T658"],"7rwe1r":["T657","T658"],"avpqhd":["T657","T658"],"luzdt6":["T657","T658"],"vkza7l":["T657","T658"],"156widb":["T657","T658"],"1cswrkx":["T659"],"n2dikw":["T659"],"1n2khh2":["T659"],"upgbju":["T659"],"60ghh6":["T659"],"1ftdol6":["T659"],"1yb17hi":["T659"],"1f6gfso":["T659"],"yf5h5g":["T659"],"1wmddj8":["T659"],"139fsov":["T514","T515","T660","T661"],"1yz9kq5":["T660","T661"],"3wtezf":["T660","T661"],"womqx":["T660","T661"],"1evqog3":["T660","T661"],"icf2n":["T660","T661"],"8z425d":["T660","T661"],"65vs0b":["T660","T661"],"bseo95":["T660","T661"],"tw6m0p":["T660","T661"],"b9lzav":["T660","T661"],"cbthyl":["T660","T661"],"11cnamn":["T660","T661"],"1jj9h89":["T660","T661"],"jj2hkb":["T660","T661"],"1j6y4nl":["T660","T661"],"1oflyi7":["T660","T661"],"1t51i6p":["T660","T661"],"yaomh7":["T660","T661"],"s68aze":["T662","T663","T664","T665"],"1hlwmzi":["T662","T663","T664","T665"],"kglz0m":["T662","T663","T664","T665"],"16bvk4m":["T662","T663","T664","T665"],"elhg3i":["T662","T663","T664","T665"],"jhuvgi":["T662","T663","T664","T665"],"a5p6ej":["T662","T663","T664","T665"],"1ee93ah":["T662","T663","T664","T665"],"bpy68s":["T662","T663","T664","T665"],"1qbwaw0":["T662","T663","T664","T665"],"1j64jak":["T662","T663","T664","T665"],"10yqkg":["T662","T663","T664","T665"],"17cplnc":["T662","T663","T664","T665"],"12l2v6x":["T662","T663","T664","T665"],"1g21vk3":["T662","T663","T664","T665"],"vfeobb":["T662","T663","T664","T665"],"1216l0h":["T662","T663","T664","T665"],"1uq9763":["T662","T663","T664","T665"],"oszq68":["T662","T663","T664","T665"],"1e53mg8":["T662","T663","T664","T665"],"f54wml":["T662","T663","T664","T665"],"tr5vdf":["T662","T663","T664","T665"],"1bbkz41":["T662","T663","T664","T665"],"1b30ou":["T662","T663","T664","T665"],"1uwq2nm":["T662","T663","T664","T665"],"ubtzal":["T553","T554","T662","T663","T664","T665"],"fjkdvj":["T662","T663","T664","T665"],"19tumqk":["T662","T663","T664","T665"],"ara94c":["T662","T663","T664","T665"],"16lymwm":["T662","T663","T664","T665"],"138hhze":["T662","T663","T664","T665"],"e97m0l":["T667"],"zget5z":["T667"],"hb5h1":["T667"],"rc0cuj":["T667"],"gs1bvp":["T667"],"12b6q6z":["T667"],"7tk3vx":["T667"],"zrsx85":["T667"],"1f9tp9b":["T667"],"1b8prsp":["T667"],"1pgz8en":["T667"],"fhtdzd":["T667"],"1622ul3":["T667"],"17id7ol":["T667"],"1ncwikb":["T667"],"17ro9yt":["T667"],"172vpij":["T667"],"1fqlr31":["T667"],"dslps9":["T667"],"bfnw5b":["T667"],"a00nzt":["T667"],"16fwgyv":["T667"],"10ksead":["T667"],"1u3sthn":["T667"],"1y5nz99":["T667"],"13ug7au":["T671","T672","T673"],"fji1n6":["T671","T672","T673"],"7pwyp6":["T671","T672","T673"],"1ok5y4q":["T671","T672","T673"],"8v0ivc":["T671","T672","T673"],"17q2iyw":["T671","T672","T673"],"1izq6vw":["T671","T672","T673"],"1x8ck14":["T671","T672","T673"],"1b0sq7m":["T671","T672","T673"],"br3i2u":["T671","T672","T673"],"b11f66":["T671","T672","T673"],"gr4lni":["T671","T672","T673"],"mv0m2i":["TIA-S756"],"30fb2":["TIA-S756"],"1isw2as":["TIA-S756"],"1ggmqsk":["TIA-S756"],"1g3wl2a":["TIA-S756"],"1p98a5j":["TIA-S756"],"1s71g29":["TIA-S757"],"agzy8n":["TIA-S757"],"1yl5my1":["TIA-S757"],"1xfcpfr":["TIA-S757"],"18blmqp":["TIA-S757"],"ds3rid":["TIA-S757"],"1cvxn2r":["TIA-S757"],"s0u70l":["TIA-S757"],"x87vcr":["TIA-S757"],"1d1m759":["TIA-S757"],"1xnu6gr":["TIA-S757"],"10j05ol":["TIA-S757"],"1ly00qt":["TIA-S757"],"xjjp6j":["TIA-S757"],"s35g3k":["TIA-S758"],"cuxzgc":["TIA-S758"],"10za8q8":["TIA-S758"],"w8dsto":["TIA-S758"],"dmw35c":["TIA-S758"],"1o9ijyd":["TIA-S758"],"14xuk23":["TIA-S758"],"sk35xp":["TIA-S758"],"1eu7c83":["TIA-S758"],"1ra318d":["TIA-S758"],"1ua4gjv":["TIA-S758"],"1i6dxxx":["TIA-S758"],"1oad7nx":["TIA-S758"],"z17b37":["TIA-S758"],"1ql4pq5":["TIA-S759"],"yfwtik":["TIA-S759"],"3dqb70":["TIA-S759"],"1hu3k70":["TIA-S759"],"157gie":["TIA-S759"],"85wr7e":["TIA-S759"],"n5easm":["TIA-S759"],"6thcd0":["TIA-S759"],"7xjt38":["TIA-S759"],"1bvfwjp":["TIA-S760"],"1vr41ag":["TIA-S760"],"1v6cqxw":["TIA-S760"],"1uxzqsw":["TIA-S760"],"enr430":["TIA-S760"],"gh3h2o":["TIA-S760"],"1jhhize":["TIA-S760"],"c89xiy":["TIA-S760"],"1d00kay":["TIA-S760"],"1q17wje":["TIA-S760"],"1x6cfhu":["TIA-S760"],"fq28f8":["TIA-S760"],"1isx2gg":["TIA-S760"],"14amlv0":["TIA-S760"],"1ufhur4":["TIA-S760"],"plk67p":["TIA-S761"],"1x79bwn":["TIA-S761"],"ehe4u4":["TIA-S761"],"1dtec9l":["TIA-S761"],"cbhp32":["TIA-S761"],"1xbnlmy":["TIA-S761"],"1uu6pyc":["TIA-S761"],"5bz18a":["TIA-S761"],"1kjcods":["TIA-S761"],"qr0ii9":["TIA-S766"],"1owdzwv":["TIA-S766"],"pwml6":["TIA-S766"],"17ukvum":["TIA-S766"],"1kd1kbq":["TIA-S766"],"kip4fa":["TIA-S766"],"1w1ytu4":["TIA-S766"],"xag2j8":["TIA-S766"],"1j41e7s":["TIA-S766"],"kpkjo4":["TIA-S766"],"1cfwj8m":["TIA-S766"],"135hv2a":["TIA-S766"],"1q1d1ju":["TIA-S766"],"1ez7di2":["TIA-S766"],"2phmm":["TIA-S770","TIA-S771","TIA-S772"],"x797su":["TIA-S770","TIA-S771","TIA-S772"],"1l9nmzu":["TIA-S770","TIA-S771","TIA-S772"],"iq202":["TIA-S770","TIA-S771","TIA-S772"],"1wvfj3m":["TIA-S770","TIA-S771","TIA-S772"],"17eayzk":["TIA-S770","TIA-S771","TIA-S772"],"1ay03tc":["TIA-S770","TIA-S771","TIA-S772"],"1i2w9hg":["TIA-S770","TIA-S771","TIA-S772"],"vzwq8w":["TIA-S770","TIA-S771","TIA-S772"],"dpzb49":["TIA-S770","TIA-S771","TIA-S772"],"4g09yn":["TIA-S770","TIA-S771","TIA-S772"],"dzhch":["TIA-S770","TIA-S771","TIA-S772"],"4frpkr":["TIA-S775","TIA-S776"],"ngiq1x":["TIA-S775","TIA-S776"],"1j0otav":["TIA-S775","TIA-S776"],"1c6yo3p":["TIA-S775","TIA-S776"],"b3snqz":["TIA-S775","TIA-S776"],"18rrsy5":["TIA-S775","TIA-S776"],"1gfs8js":["TIA-S775","TIA-S776"],"tcmm8":["TIA-S775","TIA-S776"],"1uyx1ww":["TIA-S775","TIA-S776"],"1i1w8pw":["TIA-S775","TIA-S776"],"ckukcg":["TIA-S775","TIA-S776"],"4f3pux":["TIA-S775","TIA-S776"],"12rdm63":["TIA-S775","TIA-S776"],"dqf4jp":["TIA-S775","TIA-S776"],"ld8gxf":["TIA-S775","TIA-S776"],"k9rn6x":["TIA-S777","TIA-S778"],"1td8wfs":["TIA-S777","TIA-S778"],"1jipdtk":["TIA-S777","TIA-S778"],"oz9zg":["TIA-S777","TIA-S778"],"1o7sojc":["TIA-S777","TIA-S778"],"cidmkm":["TIA-S777","TIA-S778"],"maiijm":["TIA-S777","TIA-S778"],"1nren0a":["TIA-S777","TIA-S778"],"uq9kvu":["TIA-S777","TIA-S778"],"137zdec":["TIA-S777","TIA-S778"],"cy8fw8":["TIA-S777","TIA-S778"],"obme6s":["TIA-S777","TIA-S778"],"190axwl":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"1p7a13n":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"z7jlh5":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"flqf5b":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"ueghb9":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"16a2nqf":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"m3w53j":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"dkx3p5":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"hjbvhf":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"7fqj9d":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"1lqy0d5":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"1xd5a6n":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"155i41x":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"fy3uyv":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"8qudrt":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"142j5ur":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"dzbkqp":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"1dymaop":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"15vhxwz":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"7s1pt9":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"rwvzgz":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"2uw4dt":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"1l01jf3":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"1m239td":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"cu6lij":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"i8qewp":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"1034knn":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"1wahwgl":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"1rsh0bn":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"k39e0x":["TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"h5lwnr":["T476","T477","T478","T479","TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"1jlxpu1":["T476","T477","T478","T479","TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"dzq5r7":["T476","T477","T478","T479","TIA-S799","TIA-S800","TIA-S801","TIA-S802","TIA-S803"],"19uurnd":["TIA-S804"],"ynnern":["TIA-S804"],"1vem5k9":["TIA-S804"],"16tnyn":["TIA-S804"],"1t13hrl":["TIA-S804"],"wnr8sl":["TIA-S804"],"1qoaky7":["TIA-S804"],"kpltc9":["TIA-S804"],"1uloyhj":["TIA-S804"],"15764p1":["TIA-S804"],"fz01a3":["TIA-S804"],"yruk25":["TIA-S804"],"41mkmh":["TIA-S805"],"1yfa9by":["TIA-S805"],"1y6l9uy":["TIA-S805"],"jafvs2":["TIA-S805"],"wuqulu":["TIA-S805"],"1dptfq4":["TIA-S805"],"8yqpyc":["TIA-S805"],"1e6oqh4":["TIA-S805"],"svpex0":["TIA-S805"],"1xar8km":["TIA-S805"],"j6um7i":["TIA-S805"],"bqs2gu":["TIA-S805"],"nmv36h":["TIA-S806","TIA-S807"],"1kvyjfz":["TIA-S806","TIA-S807"],"5ix6sp":["TIA-S806","TIA-S807"],"1dwo2sb":["TIA-S806","TIA-S807"],"z3c1kp":["TIA-S806","TIA-S807"],"q3674v":["TIA-S806","TIA-S807"],"vdsr0d":["TIA-S806","TIA-S807"],"1lqc651":["TIA-S806","TIA-S807"],"v5xtvj":["TIA-S806","TIA-S807"],"1c3jhld":["TIA-S806","TIA-S807"],"10644i1":["TIA-S806","TIA-S807"],"1wjhhoz":["TIA-S806","TIA-S807"],"113zx7p":["TIA-S806","TIA-S807"],"1lmmgk3":["TIA-S806","TIA-S807"],"1tsnmxh":["TIA-S806","TIA-S807"],"z7ekv7":["TIA-S806","TIA-S807"],"p0wbgh":["TIA-S806","TIA-S807"],"15rdyzc":["TIA-S806","TIA-S807"],"7taypw":["TIA-S806","TIA-S807"],"ep4n8g":["TIA-S806","TIA-S807"],"sinl8s":["TIA-S806","TIA-S807"],"wr4y9k":["TIA-S806","TIA-S807"],"15o8egw":["TIA-S806","TIA-S807"],"dwxr39":["TIA-S812","TIA-S813"],"yfdpyj":["TIA-S812","TIA-S813"],"4t70kt":["TIA-S812","TIA-S813"],"1jceojr":["TIA-S812","TIA-S813"],"1y55xcx":["TIA-S812","TIA-S813"],"yqyfrz":["TIA-S812","TIA-S813"],"1m1hb71":["TIA-S812","TIA-S813"],"jpadbv":["TIA-S812","TIA-S813"],"1vom4dt":["TIA-S812","TIA-S813"],"13i5w53":["TIA-S812","TIA-S813"],"wjkhpl":["TIA-S812","TIA-S813"],"1q347kd":["TIA-S812","TIA-S813"],"1pgx82v":["TIA-S812","TIA-S813"],"1ovsqkh":["TIA-S812","TIA-S813"],"14ogm67":["TIA-S812","TIA-S813"],"c5hpqp":["TIA-S814","TIA-S815"],"1q93w9j":["TIA-S814","TIA-S815"],"uruorl":["TIA-S814","TIA-S815"],"x2ag2v":["TIA-S814","TIA-S815"],"1o4ezcp":["TIA-S814","TIA-S815"],"1cgjxs5":["TIA-S814","TIA-S815"],"1oti56z":["TIA-S814","TIA-S815"],"1z5adx":["TIA-S814","TIA-S815"],"1akh0pv":["TIA-S814","TIA-S815"],"83hfap":["TIA-S816","TIA-S817"],"q0rdlj":["TIA-S816","TIA-S817"],"mum6wt":["TIA-S816","TIA-S817"],"me69nb":["TIA-S816","TIA-S817"],"xif9f5":["TIA-S816","TIA-S817"],"1wkvia7":["TIA-S816","TIA-S817"],"fmb26x":["TIA-S816","TIA-S817"],"zh7i9f":["TIA-S816","TIA-S817"],"chksih":["TIA-S816","TIA-S817"],"hy7oxr":["TIA-S816","TIA-S817"],"dzi98h":["TIA-S816","TIA-S817"],"v14rmh":["TIA-S816","TIA-S817"],"6eyu5n":["TIA-S816","TIA-S817"],"ywsvg5":["TIA-S816","TIA-S817"],"19f475v":["TIA-S816","TIA-S817"],"1t2yrp1":["TIA-S816","TIA-S817"],"1jpz06j":["TIA-S816","TIA-S817"],"dte465":["TIA-S816","TIA-S817"],"gvnt8w":["TIA-S818","TIA-S819"],"15cl6o3":["TIA-S818","TIA-S819"],"x7jz7x":["TIA-S818","TIA-S819"],"5athjf":["TIA-S818","TIA-S819"],"1wamlp5":["TIA-S818","TIA-S819"],"od3u3":["TIA-S818","TIA-S819"],"unai0l":["TIA-S818","TIA-S819"],"1vfquo3":["TIA-S818","TIA-S819"],"kz7mru":["T563","T564","TIA-S818","TIA-S819"],"1ozhdcy":["TIA-S818","TIA-S819"],"jlznsi":["TIA-S818","TIA-S819"],"82qwxa":["TIA-S818","TIA-S819"],"1lphm1m":["TIA-S818","TIA-S819"],"lpmolu":["TIA-S818","TIA-S819"],"1rpvblu":["TIA-S818","TIA-S819"],"3euos0":["TIA-S818","TIA-S819"],"1cvcxmk":["TIA-S818","TIA-S819"],"7fizzw":["TIA-S818","TIA-S819"],"15m0wlg":["TIA-S818","TIA-S819"],"lnpp2g":["TIA-S818","TIA-S819"],"utx10k":["TIA-S818","TIA-S819"],"14g3pf1":["TIA-S818","TIA-S819"],"bf87z":["TIA-S818","TIA-S819"],"p5z50d":["TIA-S818","TIA-S819"],"1t0gt83":["TIA-S818","TIA-S819"],"dukagl":["TIA-S818","TIA-S819"],"jv1gsh":["TIA-S818","TIA-S819"],"i3rsjn":["TIA-S818","TIA-S819"],"fkqeb1":["TIA-S818","TIA-S819"],"1aata7f":["TIA-S818","TIA-S819"],"118hybp":["TIA-S818","TIA-S819"],"ycg797":["TIA-S818","TIA-S819"],"1xngi4t":["TIA-S818","TIA-S819"],"84r0rd":["TIA-S838","TIA-S839","TIA-S840"],"o8e2y7":["TIA-S838","TIA-S839","TIA-S840"],"1aqgcdt":["TIA-S838","TIA-S839","TIA-S840"],"18nrsl7":["TIA-S838","TIA-S839","TIA-S840"],"agf3sp":["TIA-S838","TIA-S839","TIA-S840"],"128c7f1":["TIA-S838","TIA-S839","TIA-S840"],"1dr1ncb":["TIA-S838","TIA-S839","TIA-S840"],"1s4tswp":["TIA-S838","TIA-S839","TIA-S840"],"1yuaxo3":["TIA-S838","TIA-S839","TIA-S840"],"8ihos9":["TIA-S838","TIA-S839","TIA-S840"],"9xvgi7":["TIA-S838","TIA-S839","TIA-S840"],"xhacq1":["TIA-S838","TIA-S839","TIA-S840"],"1qptmaf":["TIA-S838","TIA-S839","TIA-S840"],"x66l5l":["TIA-S838","TIA-S839","TIA-S840"],"v7szyf":["TIA-S838","TIA-S839","TIA-S840"],"1yk9jkp":["TIA-S838","TIA-S839","TIA-S840"],"g6up83":["TIA-S838","TIA-S839","TIA-S840"],"x6bqqb":["TIA-S838","TIA-S839","TIA-S840"],"miqvqt":["TIA-S838","TIA-S839","TIA-S840"],"jjlteb":["TIA-S838","TIA-S839","TIA-S840"],"16pn5zp":["TIA-S838","TIA-S839","TIA-S840"],"jq8dwj":["TIA-S838","TIA-S839","TIA-S840"],"1k1nbup":["TIA-S838","TIA-S839","TIA-S840"],"v3gj5h":["TIA-S838","TIA-S839","TIA-S840"],"q1naeb":["TIA-S838","TIA-S839","TIA-S840"],"17b7eyd":["TIA-S838","TIA-S839","TIA-S840"],"12pwweb":["TIA-S838","TIA-S839","TIA-S840"],"15ha6jp":["TIA-S838","TIA-S839","TIA-S840"],"wk31rb":["TIA-S838","TIA-S839","TIA-S840"],"rzx6a5":["TIA-S838","TIA-S839","TIA-S840"],"14a0n5n":["TIA-S838","TIA-S839","TIA-S840"],"aag28d":["TIA-S838","TIA-S839","TIA-S840"],"3cxfyj":["TIA-S838","TIA-S839","TIA-S840"],"1hy1ux5":["TIA-S838","TIA-S839","TIA-S840"],"167o6im":["TIA-S841","TIA-S842","TIA-S843"],"1j06pe":["TIA-S841","TIA-S842","TIA-S843"],"13zjh1u":["TIA-S841","TIA-S842","TIA-S843"],"l69oh6":["TIA-S841","TIA-S842","TIA-S843"],"12wp44o":["TIA-S841","TIA-S842","TIA-S843"],"4iljhs":["TIA-S841","TIA-S842","TIA-S843"],"10sofsc":["TIA-S841","TIA-S842","TIA-S843"],"nsjgz4":["TIA-S841","TIA-S842","TIA-S843"],"sj4ikv":["TIA-S841","TIA-S842","TIA-S843"],"n92bk9":["TIA-S841","TIA-S842","TIA-S843"],"jlxgfd":["TIA-S841","TIA-S842","TIA-S843"],"o0v2tr":["TIA-S841","TIA-S842","TIA-S843"],"medk3s":["TIA-S841","TIA-S842","TIA-S843"],"1hmrkqs":["TIA-S841","TIA-S842","TIA-S843"],"tfmdls":["TIA-S841","TIA-S842","TIA-S843"],"1namya0":["TIA-S841","TIA-S842","TIA-S843"],"1adqqg1":["TIA-S841","TIA-S842","TIA-S843"],"1bhma8v":["TIA-S841","TIA-S842","TIA-S843"],"nwepb9":["TIA-S841","TIA-S842","TIA-S843"],"dojj5h":["TIA-S844","TIA-S845","TIA-S846"],"1372oev":["TIA-S844","TIA-S845","TIA-S846"],"bmppol":["TIA-S844","TIA-S845","TIA-S846"],"x46fsr":["TIA-S844","TIA-S845","TIA-S846"],"1i6bua5":["TIA-S844","TIA-S845","TIA-S846"],"zmpwc9":["TIA-S844","TIA-S845","TIA-S846"],"md391n":["TIA-S844","TIA-S845","TIA-S846"],"168tes5":["TIA-S844","TIA-S845","TIA-S846"],"q2kn8j":["TIA-S844","TIA-S845","TIA-S846"],"lvfhzp":["TIA-S844","TIA-S845","TIA-S846"],"a7t1n":["TIA-S844","TIA-S845","TIA-S846"],"2s81bx":["TIA-S844","TIA-S845","TIA-S846"],"1kbxpef":["TIA-S847"],"gmxndl":["TIA-S847"],"qarl3":["TIA-S847"],"14kq3no":["TIA-S847"],"1w4jnwz":["TIA-S847"],"10zd371":["TIA-S847"],"9zodqb":["TIA-S847"],"1nsu545":["TIA-S847"],"pxdb0v":["TIA-S847"],"acwdw1":["TIA-S847"],"1q5k1ke":["TIA-S847"],"1ll69pt":["TIA-S847"],"ou8ffr":["TIA-S847"],"2vsk1t":["TIA-S847"],"1003w3j":["TIA-S847"],"nkzz8b":["TIA-S847"],"7sx8mo":["TIA-S847"],"xsw4mn":["TIA-S847"],"2y8dix":["TIA-S847"],"rexen":["TIA-S847"],"130wzj5":["TIA-S847"],"pfm9rx":["TIA-S847"],"8hnk03":["TIA-S847"],"thhood":["TIA-S847"],"1mbz3xn":["TIA-S847"],"167bwtz":["TIA-S847"],"l45gap":["TIA-S847"],"1jm3c5j":["TIA-S847"],"tn1zkp":["TIA-S847"],"2wm8v1":["T523","T524","T525","T557","T558","TIA-S847"],"1uandgj":["T523","T524","T525","TIA-S847"],"q6ivh":["T523","T524","T525","TIA-S847"],"1jist8r":["T523","T524","T525","TIA-S847"],"mtvrr8":["T523","T524","T525","TIA-S847"],"1yh7208":["T523","T524","T525","TIA-S847"],"b3zd0k":["T523","T524","T525","TIA-S847"],"drk9il":["TIA-S848","TIA-S849"],"zc20lu":["TIA-S848","TIA-S849"],"19kcc9q":["TIA-S848","TIA-S849"],"iltimj":["TIA-S895"],"f0xd5x":["TIA-S895"],"704xwb":["TIA-S895"],"1y53xgt":["TIA-S895"],"ov63yq":["TIA-S895"],"hiyala":["TIA-S895"],"w57qs5":["TIA-S895"],"1ooqd17":["TIA-S895"],"162a0g5":["TIA-S895"],"24ur3n":["TIA-S895"],"5n59bc":["TIA-S895"],"1myza7k":["TIA-S895"],"1utfty9":["TIA-S895"],"wczko7":["TIA-S895"],"px514p":["TIA-S895"],"1hxm0c6":["TIA-S895"],"13cdf2i":["TIA-S895"],"jiv794":["TIA-S895"],"10wuaf4":["TIA-S895"],"1alglo2":["TIA-S895"],"sxsa7y":["TIA-S895"],"1rjo2nc":["TIA-S895"],"otbzw0":["TIA-S895"],"ix7xwx":["S947","S948","S949","S950","T485","T486","TIA-S903","TIA-S904"],"5kzh2z":["S947","S948","S949","S950","TIA-S903","TIA-S904"],"xm5nkh":["S947","S948","S949","S950","TIA-S903","TIA-S904"],"9l2vrf":["S947","S949"],"1ryen21":["S947","S949"],"1ixc2x7":["S947","S949"],"15pusph":["S947","S949"],"953h7n":["S947","S949"],"1urx8bv":["S947","S948","S949","S950","TIA-S903","TIA-S904"],"ue5d2h":["S947","S949"],"4iqu0j":["S947","S949"],"jxpti1":["S947","S949"],"1hv6f27":["S947","S949"],"1ff2gsh":["S947","S949"],"1hbmdmt":["S947","S948","S949","S950","TIA-S903","TIA-S904"],"19mshz":["S947","S949"],"hn3na5":["S947","S949"],"rk01mf":["S947","S949"],"quamvl":["S947","S949"],"hq0mgf":["S947","S949"],"61cblh":["S947","S949"],"1gsh6tj":["S947","S949"],"179lws5":["S947","S949"],"106koiz":["S947","S949"],"1nts6cd":["S947","S949"],"zztz31":["S947","S949","T467","T468","T469"],"j3ghvb":["S947","S949"],"18vj1n5":["S947","S949"],"mm5gj3":["S947","S949"],"16lkyhs":["S948","S950"],"9j8spc":["S948","S950"],"10dpv5w":["S948","S950"],"2gexuo":["S948","S950"],"1vus4xa":["S948","S950"],"fkg0ii":["S948","S950"],"1x2e3bm":["S948","S950"],"1m0obb6":["S948","S950"],"ya9afw":["S948","S950"],"mah350":["S948","S950"],"13xoloo":["S948","S950"],"4nldw":["S948","S950"],"17hlttm":["S948","S950"],"1a1rz32":["S948","S950"],"1adm91i":["S948","S950"],"13w98m":["S948","S950"],"7h1k0p":["S951","S952"],"lb92tb":["S951","S952"],"fl45yv":["S951","S952"],"nemd2d":["S951","S952"],"s39tjv":["S951","S952"],"1pmwlbh":["S951","S952"],"c4ic29":["S951","S952"],"ukn7vd":["S951","S952"],"1h4n8bv":["S951","S952"],"jokrxx":["S951","S952"],"yzapz7":["S951","S952"],"1xgqujv":["S951","S952"],"70l069":["S951","S952"],"1tgo6uf":["S951","S952"],"to9hvd":["S951","S952"],"1c3en2h":["S975","S976"],"xgv4d7":["S975","S976"],"1k3ijdx":["S975","S976"],"jgzm37":["S975","S976"],"jwwf8z":["T223","T224"],"sc63fi":["T223","T224"],"1rk0tsd":["T223","T224"],"v2d5zv":["T223","T224"],"4tzq0g":["T223","T224"],"eo6yu0":["T223","T224"],"lu9ii5":["T223","T224","T473","T474","T475"],"187z9ek":["T223","T224"],"100rspz":["T223","T224"],"14adsnd":["T223","T224"],"15mugpy":["T223","T224"],"1mzrid6":["T223","T224"],"45hr1i":["T223","T224"],"wydsit":["T223","T224"],"1ay576r":["T223","T224"],"j8jh2w":["T223","T224"],"1a28h34":["T223","T224"],"r0tcik":["T223","T224"],"dfi4ul":["T223","T224"],"1ozrqx7":["T223","T224"],"1ye65a5":["T223","T224"],"1sk1d9b":["T223","T224"],"16podsw":["T223","T224"],"16i84y4":["T223","T224"],"59fmt4":["T223","T224"],"ouayyo":["T223","T224"],"4suov6":["T223","T224"],"1io6lte":["T223","T224"],"xsy6wu":["T223","T224"],"jaoz1d":["T225","T226","T227","T228"],"acbimj":["T225","T226","T227","T228"],"r3yk09":["T225","T226","T227","T228"],"1qdvtcl":["T225","T226","T227","T228"],"1q5knbr":["T225","T226","T227","T228"],"rwfyxo":["T225","T226","T227","T228"],"10ietrc":["T225","T226","T227","T228"],"1v0grhg":["T225","T226","T227","T228"],"1le85n8":["T225","T226","T227","T228"],"1tv7cmh":["T225","T226","T227","T228"],"7cawn":["T225","T226","T227","T228"],"1f6x3j1":["T225","T226","T227","T228"],"sm1n6l":["T229","T230"],"ufrp0b":["T229","T230"],"16cslgl":["T229","T230"],"1hxlbn3":["T229","T230"],"4ke0vd":["T229","T230"],"f4tulz":["T229","T230"],"1a9chpt":["T229","T230"],"10i1md3":["T229","T230"],"1guecbp":["T229","T230"],"1bdetuj":["T229","T230"],"z20j1":["T229","T230"],"vu5edz":["T229","T230"],"1kr325t":["T229","T230"],"5emmtr":["T229","T230"],"fplxyp":["T229","T230"],"d6i5pz":["T229","T230"],"17d56w9":["T229","T230"],"927rj5":["T231"],"oyccir":["T231"],"1vd51n1":["T231"],"pk5saz":["T231"],"1rw6o11":["T231"],"17ckokb":["T231"],"1ulb819":["T231"],"1xlex1b":["T232"],"kmnohp":["T232"],"12qocgj":["T232"],"10xenf9":["T232"],"132mbk5":["T232"],"10wfihb":["T232"],"1lstudl":["T232"],"17p1bvb":["T232"],"894yj5":["T232"],"1hot6vr":["T232"],"lnru15":["T232"],"1phcxrl":["T233","T234","T235"],"d1759j":["T233","T234","T235"],"1b8j8r9":["T233","T234","T235"],"b9ouq3":["T233","T234","T235"],"8n9ngd":["T233","T234","T235"],"ztt529":["T233","T234","T235"],"x4bdb7":["T233","T234","T235"],"1t8y4t":["T233","T234","T235"],"1dki72j":["T233","T234","T235"],"q9yv4p":["T236"],"1ketazz":["T236"],"lbn0a5":["T236"],"sgzgk7":["T236"],"87obqh":["T236"],"mhj2nv":["T236"],"17brmrp":["T236"],"w4ii5v":["T236"],"swqdh5":["T236"],"u5lc97":["T236"],"99mhch":["T236"],"1sul49b":["T236"],"3aejm5":["T236"],"16md5cz":["T236"],"16fdxdx":["T236"],"135p0jl":["T236"],"tlkpxv":["T236"],"jeadit":["T236"],"dx3m7z":["T236"],"1xw0nnd":["T236"],"18wgwiv":["T236"],"10q6q8t":["T236"],"1fpir6j":["T236"],"btagep":["T236"],"1doy5p3":["T236"],"1qo8ubt":["T236"],"1tbpq2p":["T236"],"dkeiwz":["T236"],"xk0lpp":["T236"],"1bsekmj":["T236"],"1nh177d":["T236"],"1v8lsgv":["T236"],"x9x99d":["T236"],"14dy54x":["T237","T238"],"ms6ggn":["T237","T238"],"kifnyd":["T237","T238"],"16qrmpn":["T237","T238"],"18fzwel":["T237","T238"],"125b0s5":["T237","T238"],"1mupam7":["T237","T238"],"1btsph5":["T237","T238"],"1eo32p3":["T237","T238"],"t5uh5h":["T239","T240","T241"],"g6144f":["T239","T240","T241"],"11sea59":["T239","T240","T241"],"jrdnhv":["T239","T240","T241"],"1dlmg8l":["T239","T240","T241"],"16ntlyp":["T239","T240","T241"],"1bzgktv":["T239","T240","T241"],"13621r1":["T239","T240","T241"],"ebpqt7":["T239","T240","T241"],"1cnz5cd":["T239","T240","T241"],"406mar":["T239","T240","T241"],"zo3io5":["T239","T240","T241"],"4livet":["T264","T265","T266"],"u21exb":["T264","T265","T266"],"y1z43t":["T264","T265","T266"],"rqv8wn":["T264","T265","T266"],"1luy4ip":["T264","T265","T266"],"190rlnr":["T264","T265","T266"],"dvs4xl":["T264","T265","T266"],"jhf3k1":["T267","T268"],"hl5zhr":["T267","T268"],"131czy1":["T267","T268"],"ho6rrz":["T267","T268"],"1y8jwbl":["T267","T268"],"dy53y9":["T267","T268"],"1435l07":["T267","T268"],"7snvox":["T267","T268"],"1m6mphr":["T267","T268"],"1o0q61p":["T267","T268"],"1b39hir":["T267","T268"],"10b1vcl":["T267","T268"],"w60qd":["T269","T270","T271"],"n3c7kj":["T269","T270","T271"],"1q7z8ap":["T269","T270","T271"],"6gb2kj":["T269","T270","T271"],"16va6b1":["T269","T270","T271"],"bdai3":["T269","T270","T271"],"1knrnxf":["T269","T270","T271"],"1bn2ukp":["T269","T270","T271"],"1hckhf3":["T269","T270","T271"],"g8jpht":["T269","T270","T271"],"6uo04z":["T269","T270","T271"],"ugp7vh":["T269","T270","T271"],"149ov97":["T269","T270","T271"],"p7rzsl":["T272","T273"],"1vbgbar":["T272","T273"],"q2ryga":["T272","T273"],"1wuocc2":["T272","T273"],"1up6ksq":["T272","T273"],"1omqofe":["T272","T273"],"1h9rw39":["T272","T273"],"1a2h320":["T272","T273"],"1ve8vlo":["T272","T273"],"9a0ugw":["T272","T273"],"11q5x4c":["T272","T273"],"1xr75m":["T272","T273"],"1mm4jj6":["T272","T273"],"uau0sa":["T272","T273"],"1j8jxx6":["T272","T273"],"o467vw":["T272","T273"],"9ret4g":["T272","T273"],"1eknhoc":["T272","T273"],"18uigzh":["T277","T278","T279"],"iu6tc3":["T277","T278","T279"],"3p275d":["T277","T278","T279"],"p4sxpv":["T277","T278","T279"],"be5t7h":["T277","T278","T279"],"pj0hmj":["T277","T278","T279"],"w4l3l1":["T277","T278","T279"],"15ezho7":["T277","T278","T279"],"1qotwv9":["T277","T278","T279"],"jq0zq3":["T277","T278","T279"],"sgpjot":["T277","T278","T279"],"nmhwih":["T277","T278","T279"],"5bgy7f":["T277","T278","T279"],"j67zud":["T277","T278","T279"],"oek8qr":["T277","T278","T279"],"3uhwlh":["T277","T278","T279"],"l7ui63":["T277","T278","T279"],"hvb4lp":["T277","T278","T279"],"iwisah":["T280","T281"],"1j079en":["T280","T281"],"4c1noh":["T280","T281"],"wl1f87":["T280","T281"],"kda73l":["T280","T281"],"sjdmj3":["T280","T281"],"6sjntl":["T465","T466"],"1h65w8f":["T465","T466"],"mrdy3p":["T465","T466"],"zrf3vr":["T465","T466"],"zx4t5x":["T465","T466"],"fnvb13":["T465","T466"],"3ky67x":["T465","T466"],"1p1wcft":["T465","T466"],"19gayj7":["T465","T466"],"17v0f67":["T465","T466"],"j98yup":["T465","T466"],"1nucyvj":["T465","T466"],"1gcnyqd":["T465","T466"],"cz3x59":["T465","T466"],"1j98h3f":["T465","T466"],"1u5y7jx":["T465","T466"],"t3or8f":["T465","T466"],"5xz7z":["T467","T468","T469"],"12liqyp":["T467","T468","T469"],"5yw6c9":["T467","T468","T469"],"1ta7pmf":["T467","T468","T469"],"y3i8ax":["T467","T468","T469"],"19oy9ox":["T467","T468","T469"],"1apnmmj":["T467","T468","T469"],"12nvsjd":["T467","T468","T469"],"1x9ji93":["T467","T468","T469"],"1gh0buh":["T467","T468","T469"],"1wkdxsj":["T467","T468","T469"],"bsrr6x":["T467","T468","T469"],"14v42nn":["T467","T468","T469"],"1d3zk39":["T467","T468","T469"],"e56uyr":["T467","T468","T469"],"fvzi8x":["T467","T468","T469"],"1d2if7f":["T467","T468","T469"],"1au7v1":["T467","T468","T469"],"o5q3sf":["T467","T468","T469"],"mc8m95":["T467","T468","T469"],"hh1rpc":["T467","T468","T469"],"tflxso":["T467","T468","T469"],"kastu9":["T467","T468","T469"],"11c3l2m":["T467","T468","T469"],"xmf5g2":["T467","T468","T469"],"t4ac3":["T467","T468","T469"],"vbtoys":["T467","T468","T469"],"wb6yhh":["T467","T468","T469"],"1w9pzxd":["T470","T471","T472"],"h6teq3":["T470","T471","T472"],"1x36kuh":["T470","T471","T472"],"4mt6k5":["T470","T471","T472"],"6r8tyv":["T470","T471","T472"],"4z4vlz":["T470","T471","T472"],"1q0kgwp":["T470","T471","T472"],"o9n7wn":["T470","T471","T472"],"ct59t9":["T470","T471","T472"],"16hhx76":["T473","T474","T475"],"1cgi1vq":["T473","T474","T475"],"11n62jk":["T473","T474","T475"],"9sb8hc":["T473","T474","T475"],"1c8i24e":["T473","T474","T475"],"jzc94x":["T473","T474","T475"],"14ihdgv":["T473","T474","T475"],"13pobm1":["T473","T474","T475"],"1fws7d7":["T473","T474","T475"],"1i2jkfh":["T473","T474","T475"],"1d4mn44":["T473","T474","T475"],"1pffrz4":["T473","T474","T475"],"2j1970":["T473","T474","T475"],"1l4u1zw":["T473","T474","T475"],"1am217d":["T473","T474","T475"],"1frk78f":["T473","T474","T475"],"1v8ytrh":["T473","T474","T475"],"1r6liqj":["T473","T474","T475"],"ndjlta":["T473","T474","T475"],"bh1o3i":["T473","T474","T475"],"1uyjcj2":["T473","T474","T475"],"yl6yoy":["T473","T474","T475"],"fkpyd3":["T473","T474","T475"],"18q4v3t":["T473","T474","T475"],"y44kh4":["T473","T474","T475"],"16gfaw4":["T473","T474","T475"],"1q3t4ao":["T473","T474","T475"],"5v0bl4":["T473","T474","T475"],"216k9t":["T473","T474","T475"],"1pd647j":["T473","T474","T475"],"ffl91m":["T473","T474","T475"],"hez65m":["T473","T474","T475"],"1pe65u2":["T473","T474","T475"],"1dqo1i":["T473","T474","T475"],"1a29q7w":["T473","T474","T475"],"uwddjc":["T473","T474","T475"],"1gp36mo":["T473","T474","T475"],"djin5y":["T473","T474","T475"],"1wg6ao6":["T473","T474","T475"],"16kr4pm":["T473","T474","T475"],"mhtp2w":["T473","T474","T475"],"ya65hw":["T473","T474","T475"],"ue41hg":["T473","T474","T475"],"cl9oql":["T476","T477","T478","T479"],"n9uzy7":["T476","T477","T478","T479"],"1q091rd":["T476","T477","T478","T479"],"183ysjn":["T476","T477","T478","T479"],"3s7udt":["T476","T477","T478","T479"],"18ww13f":["T476","T477","T478","T479"],"dtu2md":["T476","T477","T478","T479"],"1peajwr":["T476","T477","T478","T479"],"32yg95":["T476","T477","T478","T479"],"yk04nn":["T476","T477","T478","T479"],"fvoqep":["T476","T477","T478","T479"],"1ugocy9":["T476","T477","T478","T479"],"ywgd3f":["T476","T477","T478","T479"],"11edp2x":["T476","T477","T478","T479"],"1dcsutv":["T476","T477","T478","T479"],"1m117yr":["T476","T477","T478","T479"],"s91701":["T476","T477","T478","T479"],"wnztul":["T476","T477","T478","T479"],"1g05iin":["T476","T477","T478","T479"],"1fy936f":["T476","T477","T478","T479"],"uqw1h9":["T476","T477","T478","T479"],"kxll0b":["T476","T477","T478","T479"],"ic4bn1":["T476","T477","T478","T479"],"qeca8f":["T476","T477","T478","T479"],"1u4wdfl":["T476","T477","T478","T479"],"e469yz":["T476","T477","T478","T479"],"wa8byl":["T476","T477","T478","T479"],"14weyq3":["T476","T477","T478","T479"],"8d761":["T476","T477","T478","T479"],"1hq5jdx":["T480","T481","T482","T483"],"18k131z":["T480","T481","T482","T483"],"17y9vs9":["T480","T481","T482","T483"],"h1racz":["T480","T481","T482","T483"],"1oa6bfk":["T480","T481","T482","T483"],"1u401yp":["T480","T481","T482","T483"],"1bjo427":["T480","T481","T482","T483"],"2vst6t":["T480","T481","T482","T483"],"dxxyoy":["T480","T481","T482","T483"],"1i3h3ex":["T480","T481","T482","T483"],"cbssb7":["T480","T481","T482","T483"],"e08uyo":["T480","T481","T482","T483"],"mvty9":["T480","T481","T482","T483"],"3rma2e":["T480","T481","T482","T483"],"npjym3":["T480","T481","T482","T483"],"l1cqit":["T480","T481","T482","T483"],"h78g1f":["T480","T481","T482","T483"],"9jlhfx":["T480","T481","T482","T483"],"1o6iqar":["T480","T481","T482","T483"],"xa3k05":["T480","T481","T482","T483"],"izh1cr":["T480","T481","T482","T483"],"1pj3s6d":["T480","T481","T482","T483"],"1oj2lsj":["T480","T481","T482","T483"],"1t077o9":["T480","T481","T482","T483"],"wbby67":["T480","T481","T482","T483"],"vd4z9d":["T480","T481","T482","T483"],"ajx923":["T484"],"2ci99h":["T484"],"4sqdhv":["T484"],"rkges4":["T485","T486"],"4o3wjc":["T485","T486"],"hgaw5c":["T485","T486"],"1umsepw":["T485","T486"],"15ozpnv":["T485","T486"],"1umpfix":["T485","T486"],"1mvk9a6":["T485","T486"],"1g7863h":["T485","T486"],"13ove9r":["T485","T486"],"10ogzah":["T485","T486"],"1h4zdpo":["T485","T486"],"qm0wrw":["T485","T486"],"1xznp0t":["T485","T486"],"1kqqce1":["T485","T486"],"10bm8pb":["T485","T486"],"15l63l2":["T485","T486"],"qw2yay":["T485","T486"],"1jy6f97":["T485","T486"],"1npdvsk":["T485","T486"],"1fpxr5g":["T485","T486"],"6p8icl":["T485","T486"],"fq3lf6":["T485","T486"],"dn7xce":["T485","T486"],"266q07":["T485","T486"],"1240unk":["T485","T486"],"q6spp5":["T485","T486"],"soabc5":["T509","T510"],"18xdoir":["T509","T510"],"14wurx":["T509","T510"],"10if5ah":["T509","T510"],"7ygka7":["T509","T510"],"1bzox2t":["T511","T512"],"1gfd1kf":["T511","T512"],"1ch0mox":["T511","T512"],"163aikv":["T511","T512"],"1tzxv3x":["T511","T512"],"7ic16z":["T511","T512"],"7ejpbh":["T511","T512"],"crcpth":["T511","T512"],"wl7npf":["T511","T512"],"3w36g5":["T511","T512"],"1uzfraf":["T511","T512"],"3ufjpb":["T513"],"587bsp":["T513"],"11bzn53":["T513"],"1jfrpyd":["T513"],"18w9wm3":["T513"],"1fadx0t":["T513"],"ai3sqv":["T513"],"1t92c70":["T513"],"1q3fyzx":["T513"],"ks78be":["T513"],"1qzzc7a":["T514","T515"],"1502cwi":["T514","T515"],"1fh8t0u":["T514","T515"],"ssuxcy":["T514","T515"],"1vr9vq0":["T514","T515"],"1rg43jc":["T514","T515"],"7dn49s":["T514","T515"],"1enclqg":["T514","T515"],"11gejju":["T514","T515"],"pu8vn2":["T514","T515"],"100bnki":["T514","T515"],"1wkoi3i":["T514","T515"],"1n016m0":["T514","T515"],"cu9opc":["T514","T515"],"1i1gda0":["T514","T515"],"hzy26t":["T514","T515"],"l2x97b":["T514","T515"],"1azinih":["T514","T515"],"19yps5f":["T514","T515"],"1832f05":["T514","T515"],"zdmxtf":["T514","T515"],"c0hts9":["T514","T515"],"1tn085":["T514","T515"],"kgkacj":["T514","T515"],"134aa8l":["T514","T515"],"1157tsf":["T514","T515"],"160aoll":["T514","T515"],"vwaco7":["T514","T515"],"qitlb9":["T514","T515"],"bv5qnp":["T514","T515"],"jldtwv":["T514","T515"],"sp4iyh":["T514","T515"],"bhi3xl":["T516","T517","T518"],"1xu8s1v":["T516","T517","T518"],"ufzb3x":["T516","T517","T518"],"xsyfo3":["T516","T517","T518"],"icaus5":["T516","T517","T518"],"wgb68d":["T516","T517","T518"],"zqfqnn":["T516","T517","T518"],"l090d9":["T516","T517","T518"],"1s4hu7v":["T516","T517","T518"],"8crath":["T519","T520"],"qoc06z":["T519","T520"],"1xsnhmu":["T519","T520"],"1im80ud":["T519","T520"],"dv8kn7":["T519","T520"],"z6ipwc":["T519","T520"],"1wj565j":["T519","T520"],"jcjt3d":["T519","T520"],"n8rkue":["T519","T520"],"smad1h":["T519","T520"],"1ux4eo3":["T519","T520"],"dtj0lh":["T521","T522"],"wzmiyf":["T521","T522"],"1xdyxnh":["T521","T522"],"1k5pkl9":["T521","T522"],"s1287z":["T521","T522"],"i7k275":["T521","T522"],"1nn5ye7":["T521","T522"],"8nbq75":["T521","T522"],"1sgozvf":["T521","T522"],"cb2i01":["T523","T524","T525"],"1gsh0m6":["T523","T524","T525"],"8sy7sx":["T523","T524","T525"],"9bubiv":["T523","T524","T525"],"1o9j46p":["T523","T524","T525"],"hlo4wf":["T523","T524","T525"],"yy3l4j":["T523","T524","T525"],"1rl0klp":["T523","T524","T525"],"d3vy77":["T523","T524","T525"],"19lth39":["T523","T524","T525"],"n8ee9n":["T526","T527","T528"],"149zq99":["T526","T527","T528"],"1vvfopv":["T526","T527","T528"],"k1kevd":["T526","T527","T528"],"c4rsbz":["T526","T527","T528"],"qj2lld":["T526","T527","T528"],"rimv51":["T526","T527","T528"],"hm1ek3":["T526","T527","T528"],"7dbda5":["T526","T527","T528"],"1xyo2jb":["T526","T527","T528"],"1owhipd":["T526","T527","T528"],"1px6ksv":["T526","T527","T528"],"1datef1":["T526","T527","T528"],"1elkmmr":["T526","T527","T528"],"kkac9h":["T526","T527","T528"],"s2vj93":["T526","T527","T528"],"p8pr2p":["T526","T527","T528"],"c7e2en":["T526","T527","T528"],"qo6io9":["T553","T554"],"1vwb78z":["T553","T554"],"1xdxr9c":["T553","T554"],"1uuo3yk":["T553","T554"],"1t9u600":["T553","T554"],"14h9d6v":["T553","T554"],"r4kgnp":["T553","T554"],"1les36a":["T553","T554"],"1lnda5e":["T553","T554"],"9jzh1m":["T553","T554"],"3dui5x":["T553","T554"],"ouiyss":["T553","T554"],"18ur3i0":["T553","T554"],"mfnuf0":["T553","T554"],"1b6pvoz":["T553","T554"],"at2lde":["T553","T554"],"v05fsq":["T553","T554"],"1l1kaed":["T553","T554"],"ilg0i8":["T553","T554"],"11wlov6":["T553","T554"],"1b9cb8d":["T555","T556"],"ci3cv8":["T555","T556"],"4lsiyb":["T555","T556"],"prf6xt":["T555","T556"],"zunr4r":["T555","T556"],"1fyqmwm":["T555","T556"],"11rk05l":["T555","T556"],"iw1v2r":["T555","T556"],"o2eai9":["T555","T556"],"mtn7zv":["T555","T556"],"v2v2bt":["T555","T556"],"11i1i5f":["T555","T556"],"1u270m0":["T555","T556"],"cjdj4w":["T555","T556"],"fc2w2b":["T557","T558"],"171opjc":["T557","T558"],"1j4kmwn":["T557","T558"],"soam0a":["T557","T558"],"1pvq77h":["T557","T558"],"1ex921d":["T561","T562"],"3sckj7":["T561","T562"],"12zsp7h":["T561","T562"],"11y2t6f":["T561","T562"],"o6qjbl":["T561","T562"],"dggsrz":["T561","T562"],"xryaad":["T561","T562"],"2zbk97":["T561","T562"],"10rhs75":["T561","T562"],"1m4vguf":["T561","T562"],"xwyrh5":["T561","T562"],"dbq889":["T561","T562"],"14pmi9n":["T561","T562"],"1i0g2th":["T561","T562"],"n9ku2b":["T561","T562"],"1ipq3qp":["T561","T562"],"1fgfhh3":["T561","T562"],"10cwpyh":["T561","T562"],"gsaykl":["T563","T564"],"1yd32dv":["T563","T564"],"gb7ruh":["T563","T564"],"imnt0o":["T563","T564"],"5af9r4":["T563","T564"],"170yeyw":["T563","T564"],"1enrako":["T563","T564"],"1pyso0s":["T563","T564"],"1jvt2co":["T563","T564"],"1eiaqhx":["T563","T564"],"13d4q7":["T563","T564"],"qxdm5m":["T563","T564"],"t43bwm":["T563","T564"],"1tifdwa":["T563","T564"],"xifim6":["T563","T564"],"1r7c67a":["T563","T564"],"ozpp46":["T563","T564"],"bpkr54":["T563","T564"],"4hycww":["T563","T564"],"1phqyko":["T563","T564"],"fzbwy0":["T563","T564"],"qy8bx8":["T563","T564"],"1pyll60":["T563","T564"],"1jmkz8m":["T563","T564"],"xzoeii":["T563","T564"],"10h8hi6":["T563","T564"],"1678b2e":["T563","T564"],"4t39ja":["T563","T564"],"3yu4s":["T563","T564"],"n735gc":["T563","T564"],"b855yc":["T563","T564"],"2azr7s":["T563","T564"],"i6yfk4":["T563","T564"],"ayxdj8":["T565"],"5kmhrp":["T565"],"tgz2yf":["T565"],"1ses24p":["T565"],"10ujztb":["T565"],"f8btce":["T565"],"1jondk7":["T565"],"1koyfwt":["T565"],"1d21p9n":["T565"],"kmril1":["T565"],"1i6pgag":["T565"],"73oj75":["T565"],"1mmphnv":["T565"],"nsq7b1":["T565"],"19s9apf":["T565"],"12dlqrg":["T565"],"w9jueg":["T565"],"10r9rbw":["T565"],"nxg1pq":["T565"],"u1x5zy":["T565"],"1ip1a7a":["T565"],"1ytbnxl":["T565"],"10henwn":["T565"],"loqvrx":["T565"],"1687c3b":["T565"],"r3vdsh":["T565"],"6aoa7":["T565"],"ngk8x9":["T565"],"3ubun":["T565"],"knhwu5":["T565"],"ut25ar":["T565"],"1h3wp91":["T565"],"yow2q9":["T565"],"1mqvngz":["T565"],"1yixnr1":["T565"],"1y58lgb":["T565"],"blvxt1":["T565"],"1dtkm1n":["T565"],"1sxavql":["T565"],"1ca0mep":["T566","T567"],"194tsmz":["T566","T567"],"15e6erd":["T566","T567"],"1hzw5hn":["T566","T567"],"mi3tg5":["T566","T567"],"8exvc3":["T566","T567"],"1pyks0x":["T566","T567"],"1r22haz":["T566","T567"],"13j940h":["T566","T567"],"1xqx5xz":["T566","T567"],"1bvmmix":["T566","T567"],"1cbr01p":["T570","T571"],"14udr0f":["T570","T571"],"1t3w2rh":["T570","T571"],"aqz93n":["T570","T571"],"vthfth":["T570","T571"],"mohgzx":["T570","T571"],"kkqw4n":["T570","T571"],"1o2wq69":["T570","T571"],"ylhkv":["T570","T571"],"1y3dm6l":["T572","T573","T574","T575"],"1b5sish":["T572","T573","T574","T575"],"y2hg3v":["T572","T573","T574","T575"],"1gubtvt":["T572","T573","T574","T575"],"avxzu3":["T572","T573","T574","T575"],"be5xp5":["T572","T573","T574","T575"],"1rp037":["T572","T573","T574","T575"],"v822ch":["T572","T573","T574","T575"],"17fj0a7":["T572","T573","T574","T575"],"ofd3ct":["T572","T573","T574","T575"],"1qbb2ln":["T572","T573","T574","T575"],"xd1s6v":["T572","T573","T574","T575"],"bzt3dl":["T572","T573","T574","T575"],"19wibq3":["T572","T573","T574","T575"],"82jgcd":["T572","T573","T574","T575"],"1ks76xl":["T572","T573","T574","T575"],"1wfczw7":["T572","T573","T574","T575"],"1da8u39":["T572","T573","T574","T575"],"1gwqltf":["T572","T573","T574","T575"],"14os6u7":["T572","T573","T574","T575"],"rq9041":["T572","T573","T574","T575"],"s2n0lf":["T572","T573","T574","T575"],"1yaosnp":["T572","T573","T574","T575"],"u627op":["T572","T573","T574","T575"],"1a2f1s7":["T572","T573","T574","T575"],"s0wa2t":["T572","T573","T574","T575"],"v5gsmb":["T572","T573","T574","T575"],"yl12zz":["T572","T573","T574","T575"],"mj47ep":["T572","T573","T574","T575"],"xby9yx":["T572","T573","T574","T575"],"1b6jxtj":["T572","T573","T574","T575"],"14kno6p":["TIA-S856"],"19uf3s3":["TIA-S856"],"1tufziu":["TIA-S856"],"18wwwzu":["TIA-S856"],"1aucaua":["TIA-S856"],"1hahuah":["TIA-S856"],"dv88o":["TIA-S856"],"4hmoww":["TIA-S856"],"1w3usz8":["TIA-S856"],"1g0vn7a":["TIA-S856"],"5ae1y6":["TIA-S856"],"1boubws":["TIA-S856"],"18uzewg":["TIA-S856"],"1ekxqgq":["TIA-S857"],"vu2agr":["TIA-S857"],"106kdax":["TIA-S857"],"1l695cv":["TIA-S857"],"rziu75":["TIA-S857"],"1hjecxn":["TIA-S857"],"1sxsmzp":["TIA-S857"],"abixum":["TIA-S857"],"13gi23q":["TIA-S857"],"jva6fk":["TIA-S858"],"1gl2fyk":["TIA-S858"],"1298e4w":["TIA-S858"],"rg92rt":["TIA-S858"],"1vnut7z":["TIA-S858"],"1up8nkx":["TIA-S860"],"gwd22f":["TIA-S860"],"jsd9gl":["TIA-S860"],"qckbiz":["TIA-S860"],"ynoqr1":["TIA-S860"],"ozvqsd":["TIA-S860"],"q2v9iv":["TIA-S860"],"1i7z9g1":["TIA-S860"],"1nvgk1b":["TIA-S860"],"1odqee5":["TIA-S861"],"1plxrzf":["TIA-S861"],"9wr8ad":["TIA-S861"],"1wyxfb":["TIA-S861"],"j80t2d":["TIA-S861"],"b2cwgr":["TIA-S861"],"1jbjskt":["TIA-S861"],"r4sww1":["TIA-S861"],"il7iwz":["TIA-S861"],"fga4z1":["TIA-S861"],"1dqmucr":["TIA-S861"],"y8u2rz":["TIA-S861"],"1blxa4t":["TIA-S861"],"1lk928z":["TIA-S861"],"17gk5qd":["TIA-S861"],"emzh4p":["TIA-S861"],"1eybaq3":["TIA-S861"],"liybv9":["TIA-S861"],"nbnjfn":["TIA-S861"],"68a1v9":["TIA-S861"],"9ontrf":["TIA-S861"],"1hhaz8d":["TIA-S861"],"1gpxdxf":["TIA-S862","TIA-S863"],"ih6nol":["TIA-S862","TIA-S863"],"120iq5r":["TIA-S862","TIA-S863"],"zlsaw9":["TIA-S862","TIA-S863"],"13flipj":["TIA-S862","TIA-S863"],"1m2twu9":["TIA-S862","TIA-S863"],"1sg32m7":["TIA-S862","TIA-S863"],"1n54oal":["TIA-S862","TIA-S863"],"lq0wk3":["TIA-S862","TIA-S863"],"1enppat":["TIA-S862","TIA-S863"],"1k92u7v":["TIA-S862","TIA-S863"],"udwq11":["TIA-S862","TIA-S863"],"1j70l9v":["TIA-S862","TIA-S863"],"d4egwp":["TIA-S862","TIA-S863"],"16lp6in":["TIA-S862","TIA-S863"],"mrkoht":["TIA-S862","TIA-S863"],"1ie6s4p":["TIA-S864","TIA-S865"],"r8t927":["TIA-S864","TIA-S865"],"1ey6ot5":["TIA-S864","TIA-S865"],"1lj5j0n":["TIA-S864","TIA-S865"],"1oaw0xl":["TIA-S864","TIA-S865"],"1a5cg9r":["TIA-S864","TIA-S865"],"1lhwaox":["TIA-S864","TIA-S865"],"12tf4ex":["TIA-S866"],"1x3gyo7":["TIA-S866"],"1djh0s1":["TIA-S866"],"8zdshj":["TIA-S866"],"1jqm2w9":["TIA-S866"],"1sqeac5":["TIA-S866"],"h4v0mz":["TIA-S866"],"1ypt2rp":["TIA-S866"],"70rvhv":["TIA-S866"],"12vtgel":["TIA-S866"],"3egpnn":["TIA-S866"],"14x21tx":["TIA-S866"],"1l3ym1":["TIA-S868","TIA-S869"],"a29jcv":["TIA-S868","TIA-S869"],"m04r6d":["TIA-S868","TIA-S869"],"1f5qtkj":["TIA-S868","TIA-S869"],"198v6fa":["TIA-S868","TIA-S869"],"l8tw6a":["TIA-S868","TIA-S869"],"1a5sk6y":["TIA-S868","TIA-S869"],"109jeey":["TIA-S868","TIA-S869"],"2z53a5":["TIA-S868","TIA-S869"],"1epc4zz":["TIA-S868","TIA-S869"],"1s8mz1d":["TIA-S868","TIA-S869"],"bea9sg":["TIA-S868","TIA-S869"],"tigklc":["TIA-S868","TIA-S869"],"1trpook":["TIA-S868","TIA-S869"],"1ec90vk":["TIA-S868","TIA-S869"],"gbfzpe":["TIA-S868","TIA-S869"],"1rwo00m":["TIA-S868","TIA-S869"],"1h0tlpa":["TIA-S868","TIA-S869"],"13u3e1a":["TIA-S868","TIA-S869"],"waliw":["TIA-S868","TIA-S869"],"1gvdsag":["TIA-S868","TIA-S869"],"grj7rg":["TIA-S868","TIA-S869"],"1ikvofs":["TIA-S868","TIA-S869"],"1hl5qt2":["TIA-S868","TIA-S869"],"dc0h5e":["TIA-S868","TIA-S869"],"15gpyne":["TIA-S868","TIA-S869"],"lh1z4a":["TIA-S868","TIA-S869"],"bb8s3o":["TIA-S868","TIA-S869"],"1ah8x60":["TIA-S868","TIA-S869"],"1yxapb8":["TIA-S868","TIA-S869"],"1fv20xd":["TIA-S870","TIA-S871"],"1dx563z":["TIA-S870","TIA-S871"],"fodxt9":["TIA-S870","TIA-S871"],"ingewz":["TIA-S870","TIA-S871"],"1x1en39":["TIA-S870","TIA-S871"],"51nmnd":["TIA-S870","TIA-S871"],"ouvqkb":["TIA-S870","TIA-S871"],"3xcrnp":["TIA-S870","TIA-S871"],"1s208z7":["TIA-S870","TIA-S871"],"wgpusx":["TIA-S873"],"b85ji3":["TIA-S873"],"nv4ot5":["TIA-S873"],"7dcjcf":["TIA-S873"],"19j0dnt":["TIA-S873"],"1pajd9z":["TIA-S873"],"11wc0xf":["TIA-S873"],"19kec7h":["TIA-S873"],"1wkyz1f":["TIA-S873"],"rrrphh":["TIA-S873"],"syb9j1":["TIA-S873"],"62z37n":["TIA-S873"],"1i0s5kd":["TIA-S873"],"260omj":["TIA-S873"],"lh7k9d":["TIA-S873"],"k1fw5z":["TIA-S873"],"1rgx64p":["TIA-S873"],"82hegl":["TIA-S874"],"yas8hb":["TIA-S874"],"1oje699":["TIA-S874"],"12b39vn":["TIA-S874"],"1gwz4f9":["TIA-S874"],"1fkuoul":["TIA-S874"],"i9yvc7":["TIA-S874"],"1l91eo1":["TIA-S874"],"1wrqkvz":["TIA-S874"],"1xi2rvh":["T342","T343","T344","TIA-S874"],"1vxi5wz":["TIA-S874"],"hoeo39":["TIA-S874"],"p33ow1":["TIA-S877"],"v8swbr":["TIA-S877"],"1g6rolx":["TIA-S877"],"zgr8ej":["TIA-S877"],"abjdq5":["TIA-S877"],"kkuujx":["TIA-S877"],"1h6em9z":["TIA-S877"],"dvcb6p":["TIA-S877"],"1epvmcf":["TIA-S877"],"vcwnlx":["TIA-S898","TIA-S899"],"14sjnd7":["TIA-S898","TIA-S899"],"1azbrf9":["TIA-S898","TIA-S899"],"1gi7nkz":["TIA-S898","TIA-S899"],"1xjb5n7":["TIA-S903","TIA-S904"],"1w3dz25":["TIA-S903","TIA-S904"],"v1onyz":["TIA-S903","TIA-S904"],"15fk2n5":["TIA-S903","TIA-S904"],"uc3wbr":["TIA-S903","TIA-S904"],"1q8143d":["TIA-S903","TIA-S904"],"1p0m4zz":["TIA-S903","TIA-S904"],"981zt5":["TIA-S903","TIA-S904"],"10dm313":["TIA-S903","TIA-S904"],"hbh12l":["TIA-S903","TIA-S904","TIA-S938"],"1mbyoub":["TIA-S903","TIA-S904","TIA-S938"],"1ogtew5":["TIA-S903","TIA-S904","TIA-S938"],"1g3e22z":["TIA-S905","TIA-S906"],"4d8fl9":["TIA-S905","TIA-S906"],"11slxhv":["TIA-S905","TIA-S906"],"pmlk59":["TIA-S905","TIA-S906"],"8vbh7":["TIA-S905","TIA-S906"],"l1p6pp":["TIA-S905","TIA-S906"],"1dxkuzv":["TIA-S905","TIA-S906"],"4zdxdx":["TIA-S905","TIA-S906"],"1gx1lyz":["TIA-S905","TIA-S906"],"7tawb1":["TIA-S905","TIA-S906"],"2qaunb":["TIA-S905","TIA-S906"],"711xq9":["TIA-S905","TIA-S906"],"11g5whr":["TIA-S905","TIA-S906"],"q4k55p":["TIA-S905","TIA-S906"],"pjor1v":["TIA-S905","TIA-S906"],"jxx3p1":["TIA-S905","TIA-S906"],"dxitet":["TIA-S921","TIA-S922","TIA-S923"],"9wjmu3":["TIA-S921","TIA-S922","TIA-S923"],"1qvyn1f":["TIA-S921","TIA-S922","TIA-S923"],"bw3bt9":["TIA-S921","TIA-S922","TIA-S923"],"1f7cshl":["TIA-S921","TIA-S922","TIA-S923"],"1jpbov3":["TIA-S921","TIA-S922","TIA-S923"],"1333k69":["TIA-S924","TIA-S925","TIA-S926"],"7nltej":["TIA-S924","TIA-S925","TIA-S926"],"z7r8gt":["TIA-S924","TIA-S925","TIA-S926"],"1c7fvoz":["TIA-S924","TIA-S925","TIA-S926"],"kl4t":["TIA-S924","TIA-S925","TIA-S926"],"1yt3suj":["TIA-S924","TIA-S925","TIA-S926"],"w1lk45":["TIA-S924","TIA-S925","TIA-S926"],"1bsi3ah":["TIA-S924","TIA-S925","TIA-S926"],"y3h8en":["TIA-S924","TIA-S925","TIA-S926"],"14vexcl":["TIA-S927"],"1p9ttyz":["TIA-S927"],"1pbdx41":["TIA-S927"],"1cadk8n":["TIA-S927"],"104ngep":["TIA-S927"],"vay88f":["TIA-S927"],"16wt2h5":["TIA-S927"],"z3z67f":["TIA-S927"],"geayo5":["TIA-S927"],"hpnquz":["TIA-S927"],"17nd619":["TIA-S927"],"yopcy9":["TIA-S927"],"1jd62iv":["TIA-S927"],"16ph9k1":["TIA-S927"],"mt0c7z":["TIA-S927"],"1pppksp":["TIA-S927"],"1okyhnz":["TIA-S927"],"onx1t":["TIA-S927"],"1e13e4l":["TIA-S934"],"v58qkv":["TIA-S934"],"t6v9vt":["TIA-S934"],"2wcdqv":["TIA-S934"],"ej8qgh":["TIA-S934"],"j372k7":["TIA-S934"],"r1eqy1":["TIA-S934"],"1tg6qs9":["TIA-S935","TIA-S936","TIA-S937"],"8dt2zv":["TIA-S935","TIA-S936","TIA-S937"],"1sm91bp":["TIA-S935","TIA-S936","TIA-S937"],"1ud1dvn":["TIA-S935","TIA-S936","TIA-S937"],"1c6q1qh":["TIA-S938"],"g78i8f":["TIA-S938"],"1b0y08d":["TIA-S938"],"l4hkg7":["TIA-S938"],"1n9gnc1":["TIA-S938"],"1hjuqfz":["TIA-S938"],"11to65p":["TIA-S938"],"x6kfzb":["TIA-S938"],"y2kz9x":["TIA-S938"],"1whmjnv":["TIA-S938"],"iyg871":["TIA-S938"],"5t2j1t":["TIA-S938"],"5vudwz":["TIA-S938"],"dxr271":["TIA-S938"],"132p6rf":["TIA-S938"],"18vbr7x":["N260134"],"cjcrmj":["N260134"],"1jiiz8l":["N260134"],"ll59e7":["N260134"],"1rqq99t":["N260134"],"zgjkjt":["N260134"],"1regnan":["N260134"],"6gm6x9":["N260134"],"1m62x6z":["N260134"],"ip59wn":["N260134"],"1onlu61":["N260134"],"ymhx3l":["N260134"],"1sczkmn":["N260134"],"rjso40":["N260134"],"1jx0bz5":["N260134"],"zzcbrm":["N260134"],"8e49h7":["N260134"],"9drzrs":["N260134"],"1u9dj9l":["N260134"],"can8gt":["N260140","N260141"],"pdd0bf":["N260140","N260141"],"r2h0vx":["N260140","N260141"],"m2jedj":["N260140","N260141"],"1kjhs2x":["N260140","N260141"],"1sjaso7":["N260140","N260141"],"13lgyc5":["N260140","N260141"],"2moqer":["N260140","N260141"],"17w3hs9":["N260140","N260141"],"1r4rkyv":["N260140","N260141"],"1hxlxex":["N260140","N260141"],"1wueq7z":["N260140","N260141"],"1i1x50x":["N260140","N260141"],"vj0un3":["N260140","N260141"],"ufs9y1":["N260140","N260141"],"1ymoojb":["N260140","N260141"],"1yh1yex":["N260140","N260141"],"prmcot":["N260140","N260141"],"gz5y0n":["N260140","N260141"],"ab2pex":["N260140","N260141"],"k65x2v":["N260140","N260141"],"zcir31":["N260140","N260141"],"nsnxak":["N260140","N260141"],"bj64x1":["N260140","N260141"],"5i95wm":["N260140","N260141"],"12r8hfb":["N260140","N260141"],"1fn7ljo":["N260140","N260141"],"1hrwdyl":["N260140","N260141"],"t4q79p":["N260161","N260162"],"1xq8833":["N260161","N260162"],"7vzurk":["N260161","N260162"],"1ddmg9c":["N260161","N260162"],"1k2y2s9":["N260161","N260162"],"1fqftxp":["N260161","N260162"],"1actv2e":["N260161","N260162"],"1wqxf7m":["N260161","N260162"],"gznuar":["N260161","N260162"],"7a6fg8":["N260161","N260162"],"74zl5k":["N260161","N260162"],"c0tqnl":["N260161","N260162"],"qeyppm":["N260161","N260162","N260180","N260181","N260182","T073","T345"],"1f39w2j":["N260161","N260162","N260180","N260181","N260182","T073","T345"],"1p04izx":["N260161","N260162"],"ck4ds3":["N260161","N260162"],"1aqoug5":["N260161","N260162"],"9kevc7":["N260161","N260162"],"r12z5t":["N260161","N260162"],"zzbj9b":["N260161","N260162"],"12evat1":["N260161","N260162"],"g3q963":["N260161","N260162"],"1bit8pp":["N260161","N260162"],"1lr30i1":["N260161","N260162"],"1svth03":["N260161","N260162"],"6ffb2t":["N260161","N260162"],"6fjpz7":["N260161","N260162"],"1k07k0h":["N260161","N260162"],"wutgbz":["N260161","N260162"],"13c2h1d":["N260161","N260162"],"1w9mfsb":["N260161","N260162"],"9hudp9":["N260161","N260162"],"5471br":["N260161","N260162","N260180","N260181","N260182","N260186"],"w4g99l":["N260161","N260162","N260180","N260181","N260182","N260186"],"790c51":["N260180","N260181","N260182"],"18h4b7r":["N260180","N260181","N260182"],"1eztoex":["N260180","N260181","N260182"],"pxfz8r":["N260180","N260181","N260182"],"ekityt":["N260180","N260181","N260182"],"g36oub":["N260180","N260181","N260182"],"1catrl1":["N260180","N260181","N260182"],"1r90ryz":["N260180","N260181","N260182"],"79h3xp":["N260180","N260181","N260182"],"xwiaij":["N260180","N260181","N260182"],"1qkpfut":["N260180","N260181","N260182"],"b3gp2r":["N260180","N260181","N260182"],"2ki6wy":["N260180","N260181","N260182"],"1189aly":["N260180","N260181","N260182"],"1gtr7mn":["N260180","N260181","N260182"],"8q7ow8":["N260180","N260181","N260182"],"gye3e0":["N260180","N260181","N260182"],"3re4sh":["N260180","N260181","N260182"],"1jdyh9u":["N260180","N260181","N260182"],"1hm4dra":["N260180","N260181","N260182"],"1bb70v":["N260180","N260181","N260182"],"1jg8uok":["N260180","N260181","N260182"],"1h5b7ho":["N260180","N260181","N260182"],"szy6fh":["N260180","N260181","N260182"],"7plca9":["N260186"],"ubn713":["N260186"],"t5v0y5":["N260186"],"17kc2h7":["N260186"],"owjkgp":["N260186"],"17lncsj":["N260186"],"11n7yp1":["N260186"],"qwpegj":["N260186"],"1wz94yl":["N260186"],"nya8zf":["N260186"],"s1eptp":["N260186"],"6hs0pf":["N260186"],"48nudx":["N260186"],"1jtepl6":["S978"],"1eyvs1q":["S978"],"1o19qji":["S978"],"11bepum":["S978"],"610fa9":["S978"],"1aliddb":["S978"],"1fqqv5t":["S978"],"w3gpo1":["S979"],"rjrkrv":["S979"],"1qacaan":["S979"],"2v4fs5":["S979"],"92dp3c":["S979"],"qbvg0g":["S979"],"1m4i8w2":["S979"],"9liz2":["S979"],"nhlq7v":["S979","S982"],"118rng9":["S979","S982"],"8fz3f4":["S979","S982"],"13vj6ns":["S979","S982"],"1r5vjkx":["S979","S982"],"1e23q57":["S979","S982"],"xopu99":["S979","S982"],"prglk9":["S979"],"wzit9g":["S979"],"1wl78mo":["S979"],"74cbpj":["S979"],"11t2r9i":["S979"],"vzy2uu":["S979"],"3w992u":["S979","S982"],"ug5z1l":["S979","S982"],"17xwiqv":["S979","S982"],"td50rl":["S979","S982"],"1ptr5sc":["S979","S982"],"hj6qco":["S979","S982"],"6q6p1s":["S979","S982"],"qo2kq7":["S979","S982"],"tai269":["S979","S982"],"jdc39a":["S979"],"3dinhh":["S979"],"1kcrc4s":["S979"],"1va8dgo":["S979"],"9jgtzt":["S979"],"10172cz":["S979"],"1stre0":["S982"],"1fqizp5":["S982"],"1nsq2cx":["S982"],"qaahv2":["S982"],"hfmawq":["S982"],"1fs60w3":["S982"],"1avntk8":["S982"],"1y2rant":["S982"],"60w8f2":["S982"],"9x5l7z":["S982"],"b56oy0":["S982"],"1pbza1l":["S982"],"1hql5gd":["S982"],"sxnufg":["S982"],"f9c6t3":["S982"],"1w2g1y1":["S982"],"1iab1sm":["S982"],"u8pb1m":["S982"],"1y06qim":["S982"],"1bybffx":["S982"],"2lefaz":["S982"],"slxmhc":["S982"],"1xg8ha0":["S982"],"56blmb":["S982"],"1sqzcnl":["S982"],"xvq2nt":["S982"],"yj615f":["S982"],"1omb5we":["S982"],"1srf21t":["S982"],"1i69qz3":["S982"],"hu8ahk":["S982"],"1dz1z9j":["S982"],"gb5byh":["S982"],"2opwjp":["T073","T345"],"1dpzzfz":["T073","T345"],"wv1bys":["T073","T345"],"137afe4":["T073","T345"],"11ie2ac":["T073","T345"],"fvat5x":["T073","T345"],"1sdko4h":["T340","T341"],"12j2t9g":["T340","T341"],"229zb8":["T340","T341"],"v7h69g":["T340","T341"],"1hls8ry":["T340","T341"],"1ju08ya":["T340","T341"],"1d69ljy":["T340","T341"],"1mid1qo":["T340","T341"],"17m4m0o":["T340","T341"],"14v01gf":["T340","T341"],"1f7g21l":["T340","T341"],"10gci87":["T340","T341"],"x5sa6x":["T340","T341"],"j8ttkj":["T340","T341"],"1rc5ah":["T340","T341"],"vbjrqn":["T340","T341"],"h0t51t":["T340","T341"],"1jpfzov":["T340","T341"],"1rsuik5":["T340","T341"],"8itxp7":["T340","T341"],"16i1359":["T340","T341"],"1f39r4f":["T340","T341"],"u4sfm5":["T340","T341"],"1pnavuz":["T340","T341"],"f2wh6x":["T340","T341"],"1d1lice":["T340","T341"],"1er6cdr":["T340","T341"],"4b8st0":["T340","T341"],"f3jctp":["T340","T341"],"1mmpuq2":["T340","T341"],"jp2xrn":["T340","T341"],"156lsig":["T340","T341"],"174vgjt":["T340","T341"],"16z04wd":["T342","T343","T344"],"16fqdm3":["T342","T343","T344"],"t51gux":["T342","T343","T344"],"w6rh83":["T342","T343","T344"],"9wnwev":["T342","T343","T344"],"19f177h":["T342","T343","T344"],"1u414ld":["T342","T343","T344"],"m7xlmj":["T342","T343","T344"],"m7s6no":["T342","T343","T344"],"7k1r8w":["T342","T343","T344"],"1e29gvw":["T342","T343","T344"],"40kqx8":["T342","T343","T344"],"1bolxka":["T342","T343","T344"],"66qx6y":["T342","T343","T344"],"11n9rmy":["T342","T343","T344"],"bpb0ly":["T342","T343","T344"],"zqyql4":["T342","T343","T344"],"1lf5kfo":["T342","T343","T344"],"1mmuuhw":["T342","T343","T344"],"1mg2z45":["T342","T343","T344"],"1jki1yi":["T342","T343","T344"],"1qu46cb":["T342","T343","T344"],"1v7epu8":["T342","T343","T344"],"o9lxn1":["T342","T343","T344"],"154fdw2":["T342","T343","T344"],"nuyew":["T350"],"dx0g28":["T350"],"1pmb22g":["T350"],"540gku":["T350"],"o8ja76":["T350"],"1g6jufx":["T351"],"10i3dlo":["T351"],"ubqp8c":["T351"],"153yeh8":["T351"],"1si1p06":["T351"],"4wbqka":["T351"],"lfg6g6":["T351"],"10xvles":["T351"],"e63btg":["T351"],"10lfwth":["T352"],"124w1cb":["T352"],"1kqzd19":["T352"],"mwm6u3":["T352"],"16ouqop":["T352"],"1nk4a9x":["T352"],"12k6eer":["T352"],"q3ujlh":["T352"],"c93ud3":["T352"],"meo3bx":["T352"],"pew7gb":["T352"],"dz7eex":["T352"],"6348mg":["T352"],"kxbo55":["T352"],"qiljnm":["T352"],"7f9wy3":["T352"],"16rutag":["T352"],"mjq1sp":["T352"],"1pk91dl":["T353"],"115uo7b":["T353"],"krj4eh":["T353"],"j7sd9r":["T353"],"1trxw9x":["T353"],"l0e4rr":["T353"],"1noddxd":["T353"],"ko6ygf":["T353"],"1ot7d61":["T353"],"19otqpf":["T353"],"1ibmoh":["T353"],"1dr76qt":["T353"],"1rcsxqz":["T353"],"11dg6p5":["T353"],"pm5mkj":["T353"],"r4bb65":["T354"],"r90uan":["T354"],"108bgdh":["T354"],"uqpl75":["T354"],"14pogaz":["T354"]};

const TIARA_ORDER_OPTIONS_20261219 = {"N260111":[{"colors":["크림","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"N260118":[{"colors":["핑크","아이보리"],"size":"FREE","label":"상품"}],"N260119":[{"colors":["그린","퍼플","블루"],"size":"FREE","label":"상의"},{"colors":["아이보리","베이지","핑크","퍼플","블루","민트","블랙"],"size":"FREE","label":"가디건"}],"N260150":[{"colors":["베이지","블랙","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"N260151":[{"colors":["베이지","블랙","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"N260152":[{"colors":["베이지","블랙","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"N260153":[{"colors":["베이지","블랙","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"N260218":[{"colors":["아이보리","블랙","핑크","소라"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"N260222":[{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"N260224":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"S662":[{"colors":["아이보리","베이지","블랙","핑크"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"S663":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"S664":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"S665":[{"colors":["블루","베이지","옐로우","브라운"],"size":"55(S) / 66(M)","label":"상품"}],"S667":[{"colors":["블루","베이지","옐로우","브라운"],"size":"55(S) / 66(M)","label":"상품"}],"S668":[{"colors":["블루","베이지","옐로우","브라운"],"size":"55(S) / 66(M)","label":"상품"}],"S669":[{"colors":["블루","베이지","옐로우","브라운"],"size":"55(S) / 66(M)","label":"상품"}],"S676":[{"colors":["아이보리","핑크"],"size":"FREE","label":"상품"}],"S677":[{"colors":["아이보리","핑크"],"size":"FREE","label":"상품"}],"S678":[{"colors":["핑크","소라","크림"],"size":"55(S) / 66(M)","label":"상품"}],"S679":[{"colors":["핑크","소라","크림"],"size":"55(S) / 66(M)","label":"상품"}],"S680":[{"colors":["핑크","소라","크림"],"size":"55(S) / 66(M)","label":"상품"}],"S681":[{"colors":["아이보리","소라"],"size":"55(S) / 66(M)","label":"상품"}],"S682":[{"colors":["아이보리","소라"],"size":"55(S) / 66(M)","label":"상품"}],"S701":[{"colors":["베이지","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"S702":[{"colors":["베이지","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"S703":[{"colors":["옐로우","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"S704":[{"colors":["옐로우","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"S705":[{"colors":["옐로우","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"S706":[{"colors":["블루","핑크","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"S707":[{"colors":["블루","핑크","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"S708":[{"colors":["블루","핑크","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"S711":[{"colors":["아이보리","블랙"],"size":"","label":"상품"}],"S712":[{"colors":["아이보리","블랙"],"size":"","label":"상품"}],"S713":[{"colors":["블랙","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"S716":[{"colors":["블랙","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"S714":[{"colors":["핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"S715":[{"colors":["핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"S717":[{"colors":["옐로우","블루"],"size":"55(S) / 66(M)","label":"상품"}],"S718":[{"colors":["옐로우","블루"],"size":"55(S) / 66(M)","label":"상품"}],"S737":[{"colors":["아이보리","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","핑크","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"S738":[{"colors":["아이보리","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","핑크","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"S739":[{"colors":["아이보리","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"S740":[{"colors":["아이보리","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"S741":[{"colors":["베이지","블랙"],"size":"FREE","label":"상의"},{"colors":["베이지","블랙","브라운"],"size":"55(S) / 66(M)","label":"하의"}],"S742":[{"colors":["베이지","블랙"],"size":"FREE","label":"상의"},{"colors":["베이지","블랙","브라운"],"size":"55(S) / 66(M)","label":"하의"}],"S743":[{"colors":["아이보리","블랙","블루"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙"],"size":"FREE","label":"하의"}],"S744":[{"colors":["아이보리","블랙","블루"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙"],"size":"FREE","label":"하의"}],"S745":[{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"S746":[{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"S747":[{"colors":["아이보리","베이지","블랙","그레이"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"하의"}],"S748":[{"colors":["아이보리","베이지","블랙","그레이"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"하의"}],"S749":[{"colors":["아이보리","베이지","블랙","그레이"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"하의"}],"S750":[{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"S751":[{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"S752":[{"colors":["아이보리","블랙","핑크","크림"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","핑크","크림"],"size":"55(S) / 66(M)","label":"하의"}],"S753":[{"colors":["아이보리","블랙","핑크","크림"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","핑크","크림"],"size":"55(S) / 66(M)","label":"하의"}],"S754":[{"colors":["아이보리","블랙","핑크","크림"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","핑크","크림"],"size":"55(S) / 66(M)","label":"하의"}],"S755":[{"colors":["아이보리","블랙","핑크","크림"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","핑크","크림"],"size":"55(S) / 66(M)","label":"하의"}],"S973":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"S974":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"S979":[{"colors":["아이보리","소라","민트","퍼플","핑크","베이지"],"size":"FREE","label":"세트"}],"S980":[{"colors":["블랙","그레이","네이비"],"size":"55(S) / 66(M)","label":"상품"}],"S981":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"S983":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"S984":[{"colors":["화이트"],"size":"55(S) / 66(M)","label":"상품"}],"S985":[{"colors":["화이트","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"S986":[{"colors":["화이트","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"S987":[{"colors":["화이트","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"S988":[{"colors":["화이트×블랙 레이스"],"size":"55(S) / 66(M)","label":"상품"}],"S989":[{"colors":["크림"],"size":"55(S) / 66(M)","label":"상품"}],"S993":[{"colors":["화이트"],"size":"55(S) / 66(M)","label":"상품"}],"S994":[{"colors":["베이지","아이보리","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"S995":[{"colors":["베이지","아이보리","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"S996":[{"colors":["베이지","아이보리","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"SEP09-S980":[{"colors":["화이트+그레이 타이","화이트+블랙 타이"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["그레이","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"SEP09-S981":[{"colors":["화이트+그레이 타이","화이트+블랙 타이"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["그레이","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"SEP09-S982":[{"colors":["화이트","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T013":[{"colors":["아이보리","민트"],"size":"55(S) / 66(M)","label":"상품"}],"T014":[{"colors":["아이보리","민트"],"size":"55(S) / 66(M)","label":"상품"}],"T015":[{"colors":["아이보리","핑크","블랙"],"size":"FREE","label":"상품"}],"T016":[{"colors":["아이보리","핑크","블랙"],"size":"FREE","label":"상품"}],"T017":[{"colors":["아이보리","핑크","블랙"],"size":"FREE","label":"상품"}],"T018":[{"colors":["핑크","아이보리","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T019":[{"colors":["핑크","아이보리","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T020":[{"colors":["핑크","아이보리","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T021":[{"colors":["아이보리","핑크","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T022":[{"colors":["아이보리","핑크","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T023":[{"colors":["아이보리","핑크","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T024":[{"colors":["베이지","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T025":[{"colors":["베이지","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T026":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"하의"}],"T027":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"하의"}],"T040":[{"colors":["아이보리","베이지","핑크","소라","연두","라벤더"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"하의"}],"T041":[{"colors":["아이보리","베이지","핑크","소라","연두","라벤더"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"하의"}],"T042":[{"colors":["아이보리","베이지","핑크","소라","연두","라벤더"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"하의"}],"T043":[{"colors":["아이보리","베이지","핑크","라벤더"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","핑크"],"size":"55(S) / 66(M)","label":"하의"}],"T044":[{"colors":["아이보리","베이지","핑크","라벤더"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","핑크"],"size":"55(S) / 66(M)","label":"하의"}],"T045":[{"colors":["블랙","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"하의"}],"T046":[{"colors":["블랙","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"하의"}],"T047":[{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지","그레이","차콜"],"size":"55(S) / 66(M)","label":"하의"}],"T048":[{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지","그레이","차콜"],"size":"55(S) / 66(M)","label":"하의"}],"T049":[{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지","그레이","차콜"],"size":"55(S) / 66(M)","label":"하의"}],"T050":[{"colors":["화이트"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"하의"}],"T051":[{"colors":["베이지"],"size":"55(S) / 66(M)","label":"재킷"},{"colors":["베이지"],"size":"55(S) / 66(M)","label":"원피스"}],"T052":[{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["핑크","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T053":[{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["핑크","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T054":[{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["핑크","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T070":[{"colors":["아이보리","베이지","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"T071":[{"colors":["아이보리","베이지","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"T072":[{"colors":["아이보리","베이지","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"T074":[{"colors":["아이보리","블랙","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"T075":[{"colors":["아이보리","블랙","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"T076":[{"colors":["아이보리","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T077":[{"colors":["아이보리","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T078":[{"colors":["아이보리","핑크","그레이","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","핑크","소라","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T079":[{"colors":["아이보리","핑크","그레이","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","핑크","소라","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T080":[{"colors":["아이보리","핑크","그레이","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","핑크","소라","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T081":[{"colors":["아이보리","핑크","그레이","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","핑크","소라","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T082":[{"colors":["핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T083":[{"colors":["민트","아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T084":[{"colors":["민트","아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T085":[{"colors":["민트","아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T105":[{"colors":["블랙","와인","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T106":[{"colors":["블랙","와인","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T107":[{"colors":["블랙","와인","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T108":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T109":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T110":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T111":[{"colors":["아이보리","베이지","청록"],"size":"55(S) / 66(M)","label":"상품"}],"T112":[{"colors":["아이보리","베이지","청록"],"size":"55(S) / 66(M)","label":"상품"}],"T113":[{"colors":["아이보리","베이지","청록"],"size":"55(S) / 66(M)","label":"상품"}],"T114":[{"colors":["아이보리","소라","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","베이지","그레이"],"size":"55(S) / 66(M)","label":"하의"}],"T115":[{"colors":["아이보리","소라","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","베이지","그레이"],"size":"55(S) / 66(M)","label":"하의"}],"T116":[{"colors":["아이보리","소라","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","베이지","그레이"],"size":"55(S) / 66(M)","label":"하의"}],"T117":[{"colors":["브라운"],"size":"55(S) / 66(M)","label":"재킷"},{"colors":["아이보리","베이지","브라운"],"size":"55(S) / 66(M)","label":"원피스"}],"T117-ALT":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T118":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T119":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T120":[{"colors":["아이보리","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","베이지","그레이","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T121":[{"colors":["아이보리","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","베이지","그레이","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T141":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"하의"}],"T142":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"하의"}],"T143":[{"colors":["아이보리","베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","베이지","브라운","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T144":[{"colors":["아이보리","베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","베이지","브라운","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T145":[{"colors":["아이보리","베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","베이지","브라운","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T146":[{"colors":["아이보리","베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","베이지","브라운","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T147":[{"colors":["아이보리","블랙","그레이","차콜"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T148":[{"colors":["아이보리","블랙","그레이","차콜"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T149":[{"colors":["아이보리","블랙","그레이","차콜"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T150":[{"colors":["아이보리","블랙","그레이","차콜"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T151":[{"colors":["크림 트위드"],"size":"55(S) / 66(M)","label":"세트"},{"colors":["아이보리","핑크","소라","블랙"],"size":"55(S) / 66(M)","label":"상의"}],"T152":[{"colors":["블랙","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T153":[{"colors":["블랙","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T154":[{"colors":["아이보리","핑크","퍼플","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T155":[{"colors":["아이보리","핑크","퍼플","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T156":[{"colors":["아이보리","핑크","퍼플","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T157":[{"colors":["아이보리","핑크","퍼플","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T179":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["블랙","브라운"],"size":"55(S) / 66(M)","label":"하의"}],"T180":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["블랙","브라운"],"size":"55(S) / 66(M)","label":"하의"}],"T181":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T182":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T183":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T184":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T185":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T186":[{"colors":["베이지","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T187":[{"colors":["베이지","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T188":[{"colors":["아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T189":[{"colors":["베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T190":[{"colors":["핑크","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"T191":[{"colors":["핑크","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"T192":[{"colors":["아이보리+네이비","그레이","네이비"],"size":"55(S) / 66(M)","label":"상품"}],"T193":[{"colors":["아이보리+네이비","그레이","네이비"],"size":"55(S) / 66(M)","label":"상품"}],"T194":[{"colors":["아이보리+네이비","그레이","네이비"],"size":"55(S) / 66(M)","label":"상품"}],"T195":[{"colors":["블루","베이지","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T196":[{"colors":["블루","베이지","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T197":[{"colors":["블루","베이지","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T198":[{"colors":["아이보리","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T199":[{"colors":["아이보리","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T200":[{"colors":["아이보리","소라","네이비","브라운"],"size":"55(S) / 66(M)","label":"상품"}],"T201":[{"colors":["아이보리","소라","네이비","브라운"],"size":"55(S) / 66(M)","label":"상품"}],"T202":[{"colors":["아이보리","소라","네이비","브라운"],"size":"55(S) / 66(M)","label":"상품"}],"T203":[{"colors":["아이보리","소라","네이비","브라운"],"size":"55(S) / 66(M)","label":"상품"}],"T204":[{"colors":["블루","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T205":[{"colors":["블루","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T206":[{"colors":["아이보리","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T207":[{"colors":["아이보리","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T208":[{"colors":["핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T209":[{"colors":["화이트"],"size":"55(S) / 66(M)","label":"상품"}],"T210":[{"colors":["옐로우"],"size":"55(S) / 66(M)","label":"상품"}],"T211":[{"colors":["아이보리","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"T212":[{"colors":["아이보리","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"T213":[{"colors":["아이보리","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"T214":[{"colors":["핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T282":[{"colors":["아이보리","블랙","그레이"],"size":"55(S) / 66(M)","label":"상품"}],"T309":[{"colors":["베이지","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T310":[{"colors":["베이지","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T311":[{"colors":["화이트"],"size":"55(S) / 66(M)","label":"상품"}],"T312":[{"colors":["블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T313":[{"colors":["블랙","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T314":[{"colors":["블랙","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T315":[{"colors":["핑크"],"size":"FREE","label":"상품"}],"T316":[{"colors":["아이보리","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T317":[{"colors":["아이보리","베이지"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T318":[{"colors":["차콜"],"size":"55(S) / 66(M)","label":"상품"}],"T319":[{"colors":["아이보리","베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","핑크","소라"],"size":"55(S) / 66(M)","label":"하의"}],"T320":[{"colors":["아이보리","베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","핑크","소라"],"size":"55(S) / 66(M)","label":"하의"}],"T321":[{"colors":["아이보리","베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","핑크","소라"],"size":"55(S) / 66(M)","label":"하의"}],"T322":[{"colors":["크림"],"size":"55(S) / 66(M)","label":"상품"}],"T323":[{"colors":["아이보리","연베이지","카멜","블랙"],"size":"FREE","label":"상의"},{"colors":["베이지","브라운","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T324":[{"colors":["아이보리","연베이지","카멜","블랙"],"size":"FREE","label":"상의"},{"colors":["베이지","브라운","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T325":[{"colors":["아이보리","연베이지","카멜","블랙"],"size":"FREE","label":"상의"},{"colors":["베이지","브라운","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T326":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T327":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T328":[{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T329":[{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T330":[{"colors":["아이보리","연베이지","모카","카멜","브라운","차콜","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","핑크","카멜","브라운","와인","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T331":[{"colors":["아이보리","연베이지","모카","카멜","브라운","차콜","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","핑크","카멜","브라운","와인","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T332":[{"colors":["아이보리","연베이지","모카","카멜","브라운","차콜","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","핑크","카멜","브라운","와인","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T333":[{"colors":["아이보리","연베이지","모카","카멜","브라운","차콜","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","핑크","카멜","브라운","와인","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T334":[{"colors":["아이보리","연베이지","모카","카멜","브라운","차콜","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","핑크","카멜","브라운","와인","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T335":[{"colors":["아이보리","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T336":[{"colors":["아이보리","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T337":[{"colors":["아이보리","베이지","소라","핑크"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"하의"}],"T338":[{"colors":["아이보리","베이지","소라","핑크"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"하의"}],"T339":[{"colors":["아이보리","베이지","소라","핑크"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"하의"}],"T355":[{"colors":["아이보리","블랙","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"T356":[{"colors":["아이보리","블랙","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"T357":[{"colors":["아이보리","블랙","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"T358":[{"colors":["아이보리","블랙","핑크","소라"],"size":"55(S) / 66(M)","label":"상품"}],"T360":[{"colors":["핑크","블랙","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T361":[{"colors":["핑크","블랙","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T362":[{"colors":["핑크","블랙","아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T363":[{"colors":["라벤더","블루"],"size":"55(S) / 66(M)","label":"상품"}],"T364":[{"colors":["라벤더","블루"],"size":"55(S) / 66(M)","label":"상품"}],"T365":[{"colors":["화이트","블랙","라벤더"],"size":"55(S) / 66(M)","label":"상품"}],"T366":[{"colors":["화이트","블랙","라벤더"],"size":"55(S) / 66(M)","label":"상품"}],"T367":[{"colors":["화이트","블랙","라벤더"],"size":"55(S) / 66(M)","label":"상품"}],"T368":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T369":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T370":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T371":[{"colors":["아이보리","옐로우","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T372":[{"colors":["아이보리","옐로우","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T373":[{"colors":["아이보리","옐로우","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T374":[{"colors":["아이보리","레드 체크"],"size":"55(S) / 66(M)","label":"상품"}],"T375":[{"colors":["아이보리","레드 체크"],"size":"55(S) / 66(M)","label":"상품"}],"T392":[{"colors":["아이보리","베이지","브라운"],"size":"FREE","label":"상의"},{"colors":["아이보리","베이지","카멜","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T393":[{"colors":["아이보리","베이지","브라운"],"size":"FREE","label":"상의"},{"colors":["아이보리","베이지","카멜","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T394":[{"colors":["아이보리","베이지","브라운"],"size":"FREE","label":"상의"},{"colors":["아이보리","베이지","카멜","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T395":[{"colors":["베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T396":[{"colors":["베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T397":[{"colors":["베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T398":[{"colors":["아이보리","옐로우","핑크","소라"],"size":"FREE","label":"상의"},{"colors":["핑크","소라"],"size":"55(S) / 66(M)","label":"하의"}],"T399":[{"colors":["아이보리","옐로우","핑크","소라"],"size":"FREE","label":"상의"},{"colors":["핑크","소라"],"size":"55(S) / 66(M)","label":"하의"}],"T400":[{"colors":["아이보리","핑크","베이지","진베이지","블랙"],"size":"FREE","label":"상의"},{"colors":["연베이지","브라운","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T401":[{"colors":["아이보리","핑크","베이지","진베이지","블랙"],"size":"FREE","label":"상의"},{"colors":["연베이지","브라운","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T402":[{"colors":["아이보리","핑크","베이지","진베이지","블랙"],"size":"FREE","label":"상의"},{"colors":["연베이지","브라운","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T403":[{"colors":["체크"],"size":"55(S) / 66(M)","label":"상품"}],"T404":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T405":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T406":[{"colors":["아이보리","옐로우","소라","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T407":[{"colors":["아이보리","옐로우","소라","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T408":[{"colors":["아이보리","블랙","민트"],"size":"55(S) / 66(M)","label":"상품"}],"T409":[{"colors":["아이보리","블랙","민트"],"size":"55(S) / 66(M)","label":"상품"}],"T410":[{"colors":["아이보리","블랙","민트"],"size":"55(S) / 66(M)","label":"상품"}],"T432":[{"colors":["체크"],"size":"55(S) / 66(M)","label":"상품"}],"T433":[{"colors":["아이보리","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T434":[{"colors":["아이보리","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T435":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T436":[{"colors":["아이보리","핑크","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T437":[{"colors":["아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"T438":[{"colors":["핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T439":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T440":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T441":[{"colors":["아이보리","핑크","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T442":[{"colors":["아이보리","핑크","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T443":[{"colors":["아이보리","핑크","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T444":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T445":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T446":[{"colors":["실버","골드"],"size":"55(S) / 66(M)","label":"상품"}],"T447":[{"colors":["실버","골드"],"size":"55(S) / 66(M)","label":"상품"}],"T448":[{"colors":["블랙","연베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T449":[{"colors":["블랙","연베이지"],"size":"55(S) / 66(M)","label":"상품"}],"T450":[{"colors":["아이보리","베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"T568":[{"colors":["아이보리","베이지","브라운"],"size":"FREE","label":"상품"}],"T569":[{"colors":["아이보리","베이지","브라운"],"size":"FREE","label":"상품"}],"T588":[{"colors":["차콜","베이지","보르도"],"size":"55(S) / 66(M)","label":"상품"}],"T589":[{"colors":["차콜","베이지","보르도"],"size":"55(S) / 66(M)","label":"상품"}],"T590":[{"colors":["차콜","베이지","보르도"],"size":"55(S) / 66(M)","label":"상품"}],"T599":[{"colors":["그레이","올블랙"],"size":"FREE","label":"상품"}],"T600":[{"colors":["그레이","올블랙"],"size":"FREE","label":"상품"}],"T662":[{"colors":["아이보리","핑크","베이지","소라"],"size":"55(S) / 66(M)","label":"상품"}],"T663":[{"colors":["아이보리","핑크","베이지","소라"],"size":"55(S) / 66(M)","label":"상품"}],"T664":[{"colors":["아이보리","핑크","베이지","소라"],"size":"55(S) / 66(M)","label":"상품"}],"T665":[{"colors":["아이보리","핑크","베이지","소라"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S756":[{"colors":["아이보리","옐로우","소라","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S757":[{"colors":["소라","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S758":[{"colors":["핑크","베이지","네이비"],"size":"FREE","label":"상품"}],"TIA-S759":[{"colors":["아이보리","옐로우","핑크","소라"],"size":"FREE","label":"상품"}],"TIA-S760":[{"colors":["아이보리","크림","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S761":[{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S766":[{"colors":["블루","베이지","화이트"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S770":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S771":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S772":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S775":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S776":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S777":[{"colors":["연베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S778":[{"colors":["연베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S799":[{"colors":["아이보리","베이지","핑크","소라","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","베이지","핑크","그레이"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S800":[{"colors":["아이보리","베이지","핑크","소라","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","베이지","핑크","그레이"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S801":[{"colors":["아이보리","베이지","핑크","소라","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","베이지","핑크","그레이"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S802":[{"colors":["아이보리","베이지","핑크","소라","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","베이지","핑크","그레이"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S803":[{"colors":["아이보리","베이지","핑크","소라","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","베이지","핑크","그레이"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S804":[{"colors":["아이보리"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S805":[{"colors":["핑크"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S806":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S807":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S812":[{"colors":["도트","소라"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S813":[{"colors":["도트","소라"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S814":[{"colors":["소라+화이트","올화이트"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S815":[{"colors":["소라+화이트","올화이트"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S816":[{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S817":[{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S818":[{"colors":["아이보리","블랙"],"size":"FREE","label":"상품"}],"TIA-S819":[{"colors":["아이보리","블랙"],"size":"FREE","label":"상품"}],"TIA-S838":[{"colors":["아이보리","블랙","핑크"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","크림"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S839":[{"colors":["아이보리","블랙","핑크"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","크림"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S840":[{"colors":["아이보리","블랙","핑크"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙","크림"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S841":[{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S842":[{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S843":[{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"하의"}],"TIA-S844":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S845":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S846":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S847":[{"colors":["그레이 스트라이프"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S848":[{"colors":["크림","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S849":[{"colors":["크림","블랙"],"size":"55(S) / 66(M)","label":"상품"}],"TIA-S895":[{"colors":["핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T591":[{"colors":["베이지","아이보리","핑크"],"size":"55(S) / 66(M)","label":"세트"}],"T592":[{"colors":["베이지","아이보리","핑크"],"size":"55(S) / 66(M)","label":"세트"}],"T593":[{"colors":["베이지","아이보리","핑크"],"size":"55(S) / 66(M)","label":"세트"}],"T594":[{"colors":[],"size":"55(S) / 66(M)","label":"세트"}],"T595":[{"colors":[],"size":"55(S) / 66(M)","label":"세트"}],"T596":[{"colors":[],"size":"55(S) / 66(M)","label":"원피스"}],"T597":[{"colors":[],"size":"55(S) / 66(M)","label":"원피스"}],"T598":[{"colors":[],"size":"55(S) / 66(M)","label":"원피스"}],"T601":[{"colors":[],"size":"55(S) / 66(M)","label":"하의"},{"colors":["아이보리","핑크","소라","블랙"],"size":"55(S) / 66(M)","label":"상의"}],"T602":[{"colors":[],"size":"55(S) / 66(M)","label":"하의"},{"colors":["아이보리","핑크","소라","블랙"],"size":"55(S) / 66(M)","label":"상의"}],"T603":[{"colors":[],"size":"55(S) / 66(M)","label":"하의"},{"colors":["아이보리","핑크","소라","블랙"],"size":"55(S) / 66(M)","label":"상의"}],"T604":[{"colors":[],"size":"55(S) / 66(M)","label":"하의"},{"colors":["아이보리","핑크","소라","블랙"],"size":"55(S) / 66(M)","label":"상의"}],"T605":[{"colors":[],"size":"55(S) / 66(M)","label":"세트"}],"T606":[{"colors":[],"size":"55(S) / 66(M)","label":"세트"}],"T618":[{"colors":[],"size":"FREE","label":"베스트"},{"colors":[],"size":"FREE","label":"상의"},{"colors":[],"size":"55(S) / 66(M)","label":"하의"}],"T619":[{"colors":["아이보리","핑크","브라운","그레이","블랙"],"size":"FREE","label":"상의"},{"colors":["카멜","브라운","블랙"],"size":"","label":"하의"}],"T620":[{"colors":["아이보리","핑크","브라운","그레이","블랙"],"size":"FREE","label":"상의"},{"colors":["카멜","브라운","블랙"],"size":"","label":"하의"}],"T621":[{"colors":["아이보리","핑크","브라운","그레이","블랙"],"size":"FREE","label":"상의"},{"colors":["카멜","브라운","블랙"],"size":"","label":"하의"}],"T623":[{"colors":["아이보리","블랙","크림"],"size":"55(S) / 66(M)","label":"원피스"}],"T624":[{"colors":["아이보리","블랙","크림"],"size":"55(S) / 66(M)","label":"원피스"}],"T625":[{"colors":["크림","핑크"],"size":"FREE","label":"세트"}],"T626":[{"colors":["크림","핑크"],"size":"FREE","label":"세트"}],"T627":[{"colors":["골드","레드","브라운","블랙"],"size":"55(S) / 66(M)","label":"원피스"}],"T628":[{"colors":["골드","레드","브라운","블랙"],"size":"55(S) / 66(M)","label":"원피스"}],"T629":[{"colors":["골드","레드","브라운","블랙"],"size":"55(S) / 66(M)","label":"원피스"}],"T630":[{"colors":["골드","레드","브라운","블랙"],"size":"55(S) / 66(M)","label":"원피스"}],"T631":[{"colors":["핑크","베이지"],"size":"FREE","label":"원피스"}],"T632":[{"colors":["핑크","베이지"],"size":"FREE","label":"원피스"}],"T655":[{"colors":["베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T656":[{"colors":["베이지","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T657":[{"colors":["민트","블랙"],"size":"55(S) / 66(M)","label":"세트"}],"T658":[{"colors":["민트","블랙"],"size":"55(S) / 66(M)","label":"세트"}],"T659":[{"colors":["레드","블랙 체크"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"하의"}],"T660":[{"colors":["아이보리","베이지","브라운","그레이"],"size":"FREE","label":"상의"},{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T661":[{"colors":["아이보리","베이지","브라운","그레이"],"size":"FREE","label":"상의"},{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T667":[{"colors":["브라운"],"size":"55(S) / 66(M)","label":"세트"}],"T668":[{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"원피스"}],"T669":[{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"원피스"}],"T670":[{"colors":["아이보리","블랙","베이지"],"size":"55(S) / 66(M)","label":"원피스"}],"T671":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T672":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"T673":[{"colors":["아이보리","블랙","핑크"],"size":"55(S) / 66(M)","label":"상품"}],"N260134":[{"colors":[],"size":"55(S) / 66(M)","label":"상의"},{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"N260140":[{"colors":[],"size":"FREE","label":"상의"},{"colors":[],"size":"55(S) / 66(M)","label":"하의"}],"N260141":[{"colors":[],"size":"FREE","label":"상의"},{"colors":[],"size":"55(S) / 66(M)","label":"하의"}],"N260161":[{"colors":[],"size":"55(S) / 66(M)","label":"원피스"}],"N260162":[{"colors":[],"size":"55(S) / 66(M)","label":"원피스"}],"N260180":[{"colors":["크림","그린","브론즈"],"size":"55(S) / 66(M)","label":"원피스"}],"N260181":[{"colors":["크림","그린","브론즈"],"size":"55(S) / 66(M)","label":"원피스"}],"N260182":[{"colors":["크림","그린","브론즈"],"size":"55(S) / 66(M)","label":"원피스"}],"N260186":[{"colors":["베이지"],"size":"55(S) / 66(M)","label":"원피스"}],"S978":[{"colors":["아이보리","핑크","옐로우","연두"],"size":"FREE","label":"가디건"}],"S982":[{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","핑크","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T073":[{"colors":["아이보리","블랙","그레이"],"size":"55(S) / 66(M)","label":"원피스"}],"T345":[{"colors":["아이보리","블랙","그레이"],"size":"55(S) / 66(M)","label":"원피스"}],"T340":[{"colors":["아이보리","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T341":[{"colors":["아이보리","핑크","블랙"],"size":"FREE","label":"상의"},{"colors":["아이보리","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T342":[{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지","브라운","와인"],"size":"55(S) / 66(M)","label":"하의"}],"T343":[{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지","브라운","와인"],"size":"55(S) / 66(M)","label":"하의"}],"T344":[{"colors":["아이보리","블랙","브라운"],"size":"55(S) / 66(M)","label":"상의"},{"colors":["아이보리","블랙","베이지","브라운","와인"],"size":"55(S) / 66(M)","label":"하의"}],"T350":[{"colors":["크림","핑크"],"size":"FREE","label":"가디건"}],"T351":[{"colors":["아이보리"],"size":"FREE","label":"상의"}],"T352":[{"colors":["베이지","블랙"],"size":"55(S) / 66(M)","label":"하의"}],"T353":[{"colors":["베이지","그레이"],"size":"FREE","label":"가디건"}],"T354":[{"colors":["크림베이지","카멜"],"size":"FREE","label":"가디건"}],"T359":[{"colors":["핑크"],"size":"FREE","label":"세트"}]};
const TIARA_MEASUREMENT_REVIEW_CODES_20261219 = new Set(["T015","T016","T017","TIA-S756","TIA-S777","TIA-S778"]);


function applyTiaraOrderOptions(p) {
  const options = TIARA_ORDER_OPTIONS_20261219[codeOf(p)];
  if (!Array.isArray(options) || !options.length) return p;
  const sizes = [...new Set(options.map(o => o.size).filter(Boolean))];
  const next = { ...p, tiaraOrderOptions: options, tiaraMeasurementConflict: TIARA_MEASUREMENT_REVIEW_CODES_20261219.has(codeOf(p)) };
  if (sizes.length && options.every(o => o.size)) {
    next.size = sizes.length === 1 ? sizes[0] : '구성별 사이즈 참조';
    if (options.length > 1) next.sizeComponents = options.map(o => o.label + ' ' + o.size).join(' · ');
  }
  // Correct only confirmed catalog details; preserve photographed variant labels and retail prices.
  const code = codeOf(p);
  if (code === 'S978' || code === 'S979') {
    const colors = options[0].colors;
    next.colors = colors;
    next.color = colors.join(' / ');
    next.variantColor = next.color;
  }
  if (code === 'N260134') {
    next.desc = '상의와 하의 모두 55(S), 66(M) 사이즈로 진행되는 셋업 투피스입니다.';
    next.description = next.desc;
  }
  if (code === 'T345' && Array.isArray(next.sizeTables)) {
    next.sizeTables = next.sizeTables.map(table => ({
      ...table,
      rows: Array.isArray(table.rows) ? table.rows.filter(row => !/77\s*\(L\)|^L$/i.test(String(row['사이즈'] || ''))) : table.rows
    }));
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
  const componentNote = codeOf(p) === 'S982' ? ({ko:'스커트 포함 여부 및 구성별 판매가격은 문의해 주세요.',en:'Please enquire whether the skirt is included and about component prices.',zh:'请咨询是否包含半身裙及各组件售价。',ja:'スカートの付属有無や構成別価格はお問い合わせください。'}[LANG] || '') : '';
  return blocks ? `<div class="box wear-guide"><b>${headings[LANG] || headings.ko}</b><div class="wear-table-grid">${blocks}</div><p class="common-note">${note[LANG] || note.ko}${componentNote ? ' ' + componentNote : ''}</p></div>` : '';
}

const TIARA_QUERY_CODE_RE = /(?:^|\s)((?:tia-s|sep09-s|n|s|t)\d+(?:-alt)?)(?=\s|$)/i;
let tiaraSearchCache = { query: null, codes: null };
function tiaraNameSearchCodes(rawSearch) {
  const raw = String(rawSearch || '').normalize('NFKC').toLowerCase();
  if (tiaraSearchCache.query === raw) return tiaraSearchCache.codes;
  const input = raw.replace(/^\s*(?:티아라|tiara)\s*/i, '');
  const codeMatch = input.match(TIARA_QUERY_CODE_RE);
  const nameInput = codeMatch ? input.replace(codeMatch[0], ' ') : input;
  const lookup = nameInput.replace(/[^0-9a-z가-힣]/g, '');
  let codes = null;
  if (lookup.length >= 2) {
    let hash = 2166136261;
    for (let i = 0; i < lookup.length; i++) hash = Math.imul(hash ^ lookup.charCodeAt(i), 16777619) >>> 0;
    const key = hash.toString(36);
    const exact = TIARA_NAME_SEARCH_INDEX[key];
    const partial = TIARA_NAME_PARTIAL_INDEX[key];
    if (exact || partial) codes = [...new Set([...(exact || []), ...(partial || [])])];
    if (codes && codeMatch) codes = codes.filter(code => code === codeMatch[1].toUpperCase());
  }
  tiaraSearchCache = { query: raw, codes };
  return codes;
}
function isSpecificTiaraNameSearch(rawSearch) {
  const codes = tiaraNameSearchCodes(rawSearch);
  if (!codes?.length) return false;
  if (/^\s*(?:티아라|tiara)/i.test(rawSearch) || TIARA_QUERY_CODE_RE.test(rawSearch)) return true;
  const lookup = String(rawSearch).normalize('NFKC').toLowerCase().replace(/[^0-9a-z가-힣]/g, '');
  // Keep existing category browsing and common garment queries predictable.
  if (/^(원피스|미니원피스|미디원피스|롱원피스|투피스|쓰리피스|3피스|스커트|블라우스|블라|니트|재킷|자켓|쟈켓|가디건|나시|탑|세트|셋트|셋업|롱|미니|미디|셔츠|팬츠|바지|레이스|트위드|리본|체크|골지|프릴|플리츠|볼레로|홀터|슬림|벨트|버튼|set|ops|sk)$/.test(lookup)) return false;
  return codes.length <= 40;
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
  if (tiaraNameCodes && (/^\s*(?:티아라|tiara)/i.test(rawSearch) || TIARA_QUERY_CODE_RE.test(rawSearch))) return false;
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
  else if (FILTER === 'TIARA_NEW') f = isDecemberNew(p) && p.supplier === '티아라';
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
  const decemberNew = sortNewBySupplierAndCode(visible.filter(isDecemberNew));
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
      ${p.modelReference && !(LANG === 'ko' && p.sourceInfo === 'NICE_1216' && Array.isArray(p.wearTables) && p.wearTables.some(group => group.items && group.items['참고 모델 키'])) ? `<div class="box wear-guide"><b>${({ko:'참고 모델 착용 정보',en:'Reference model fit',zh:'参考模特试穿信息',ja:'参考モデル着用情報'}[LANG] || '참고 모델 착용 정보')}</b><p>${p.modelReference.height}cm / ${p.modelReference.weight}kg${p.modelReference.wearing ? ` · ${p.modelReference.wearing}${LANG === 'ko' ? ' 착용' : ''}` : ''}</p></div>` : ''}
      ${(['NICE_1229','NICE_1216','ANC_26FW4','JESSICA_WINTER_2026','NICE_1107','NICE_1128'].includes(p.sourceInfo)) && (!structuredSizeTables(p) || !p.fabric || !Array.isArray(p.wearTables) || !p.wearTables.length) ? `<p class="common-note">${({ko:'표기되지 않은 실측, 소재 혼용률 및 착용 특성(안감·신축성·비침 등)은 문의해 주세요.',en:'Please enquire for exact measurements, fabric composition, lining, stretch and transparency.',zh:'详细实测、面料成分、里衬及弹性等请咨询。',ja:'実寸・素材混率・裏地・伸縮性等はお問い合わせください。'}[LANG] || '')}</p>` : ''}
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
  if (hasSearch && (FILTER === 'HOME' || isSpecificTiaraNameSearch(q.value.trim()))) FILTER = 'ALL';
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
  fetch('./products-1216.json?v=' + VERSION).then(r => r.ok ? r.json() : []),
  fetch('./products-1229.json?v=' + VERSION).then(r => r.ok ? r.json() : [])
])
  .then(([baseProducts, new929, silhouetteNew, tiara1001, silhouette1012, t059Patch, productInfo1007, productInfo1017, oct18New, tiara1020, nov1107, jessicaWinter2026, ancWinterNew, nov1128, dec1216, dec1229]) => {
    const merged = new Map();
    [...silhouette1012, ...new929, ...silhouetteNew, ...tiara1001, ...t059Patch, ...baseProducts, ...oct18New, ...tiara1020, ...nov1107, ...jessicaWinter2026, ...ancWinterNew, ...nov1128, ...dec1216, ...dec1229].forEach(p => merged.set(codeOf(p), p));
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
