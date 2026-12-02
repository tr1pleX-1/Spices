/* Шафран и Дым — общие данные, корзина и иллюстрации */
(function () {
  if (window.SD) return;

  const CATEGORIES = [
    { id: 'peppers', name: 'Перцы и чили', art: 'chili', use: 'Добавляйте понемногу и пробуйте: жар раскрывается через пару минут в горячем масле.' },
    { id: 'herbs', name: 'Травы', art: 'leaf', use: 'Сушёные травы разотрите в ладонях — так выйдут эфирные масла. Кладите за 10–15 минут до конца готовки.' },
    { id: 'seeds', name: 'Семена', art: 'seeds', use: 'Прогрейте семена на сухой сковороде 30–60 секунд до аромата, затем смелите или бросьте в масло.' },
    { id: 'roots', name: 'Коренья и кора', art: 'cinnamon', use: 'Коренья любят долгое томление: в бульонах, тушёном мясе, выпечке и тёплых напитках.' },
    { id: 'blends', name: 'Смеси мира', art: 'bowl', use: 'Смеси уже сбалансированы — начните с чайной ложки на 500 г основного продукта.' },
    { id: 'exotic', name: 'Экзотика', art: 'anise', use: 'Редкие пряности сильны: одной звёздочки, стручка или щепотки нитей хватает на целое блюдо.' },
    { id: 'saltpepper', name: 'Соль и перец', art: 'peppers', use: 'Перец мелите прямо над тарелкой, соль добавляйте в конце — так сохранятся аромат и хруст.' },
    { id: 'veg', name: 'Сушёные овощи', art: 'garlic', use: 'Сушёные овощи отлично работают в маринадах и сухих натирках: они не пригорают, как свежие.' }
  ];

  // id, название, категория, страна, цена за 50 г, острота, рейтинг, отзывы, бейдж, цвет, описание
  const RAW = [
    ['chili-ancho', 'Чили анчо', 'peppers', 'Мексика', 190, 2, 4.7, 214, null, '#7A2A1C', 'Сушёный поблано с нотами чернослива, какао и табака. Основа соуса моле, чили кон карне и маринадов для говядины.'],
    ['cayenne', 'Кайенский перец', 'peppers', 'Индия', 140, 4, 4.6, 388, 'хит', '#C8341F', 'Чистый прямой жар без лишних оттенков. Щепотка оживит суп, яичницу, горячий шоколад и домашний кетчуп.'],
    ['jalapeno', 'Халапеньо, хлопья', 'peppers', 'Мексика', 210, 3, 4.5, 126, 'новинка', '#5E7A2C', 'Зелёная свежесть и травянистая острота, хлопья приятно хрустят. Хороши в гуакамоле, кукурузном хлебе и на пицце.'],
    ['habanero', 'Хабанеро', 'peppers', 'Мексика', 260, 5, 4.8, 97, 'редкость', '#E8621E', 'Фруктовый, почти абрикосовый аромат и взрывная острота. Щепотка в манговую сальсу или маринад для курицы — и хватит.'],
    ['chipotle', 'Чипотле', 'peppers', 'Мексика', 230, 3, 4.9, 301, 'хит', '#6B2E1E', 'Халапеньо, копчённые на дыму пекана: дымок, сладость и тлеющий жар. Для барбекю, бобов и майонеза к бургерам.'],
    ['urfa', 'Урфа бибер', 'peppers', 'Турция', 280, 2, 4.9, 143, 'редкость', '#4A1E1A', 'Тёмно-бордовые хлопья, вызревшие на солнце: изюм, кофе и мягкое тепло. Посыпьте хумус, яичницу или баранину.'],

    ['oregano', 'Орегано', 'herbs', 'Греция', 120, 0, 4.7, 276, 'хит', '#6E7A3A', 'Горный, смолистый, с приятной горчинкой — сушёный ароматнее свежего. Для пиццы, томатных соусов и греческого салата.'],
    ['basil', 'Базилик', 'herbs', 'Египет', 110, 0, 4.4, 154, null, '#4F6B2E', 'Сладкий, с оттенками аниса и гвоздики. Добавляйте в томатные соусы, рататуй и домашнюю фокаччу.'],
    ['thyme', 'Тимьян', 'herbs', 'Франция', 130, 0, 4.6, 189, null, '#7D8152', 'Тёплый, слегка лимонный и землистый. Классика к жаркому, грибам, бобовым и запечённым овощам.'],
    ['rosemary', 'Розмарин', 'herbs', 'Марокко', 120, 0, 4.5, 201, null, '#5D6B45', 'Хвойный бодрый аромат, который держится долго. С картофелем, ягнятиной, фокаччей и даже лимонадом.'],
    ['sage', 'Шалфей', 'herbs', 'Албания', 150, 0, 4.3, 88, null, '#8A9172', 'Бархатистый, камфорный, с лёгкой горечью. Обжарьте в сливочном масле к тыквенным ньокки и свинине.'],
    ['tarragon', 'Эстрагон', 'herbs', 'Франция', 190, 0, 4.6, 64, 'новинка', '#6F7F3B', 'Анисовая сладость и прохлада. Незаменим в беарнском соусе, курице в сливках и домашнем тархуне.'],

    ['cumin', 'Зира', 'seeds', 'Индия', 120, 0, 4.8, 512, 'хит', '#8B6A3E', 'Тёплый, ореховый, чуть горьковатый аромат. Обжарьте в масле в начале готовки — для плова, дала и кебабов.'],
    ['coriander', 'Кориандр', 'seeds', 'Марокко', 100, 0, 4.6, 233, null, '#B08A4E', 'Цитрусовые, цветочные ноты и мягкая сладость. В бородинский хлеб, маринады, соленья и карри.'],
    ['fennel', 'Фенхель', 'seeds', 'Египет', 130, 0, 4.5, 141, null, '#9AA05E', 'Сладкий анис и свежесть. Для рыбы, свиных колбасок, ржаного хлеба и чая после ужина.'],
    ['fenugreek', 'Пажитник', 'seeds', 'Индия', 110, 0, 4.3, 72, null, '#C89B3C', 'Горьковатый, с ароматом кленового сиропа. Основа карри-порошков, хмели-сунели и эфиопского бербере.'],
    ['nigella', 'Нигелла', 'seeds', 'Египет', 150, 1, 4.6, 98, 'новинка', '#2B2522', 'Чёрные семена с нотами лука, тимьяна и перца. Посыпьте лепёшки, салаты и домашний сыр.'],
    ['mustard', 'Горчица жёлтая', 'seeds', 'Канада', 90, 1, 4.4, 117, null, '#D4A73A', 'Мягкая острота, которая раскрывается в горячем масле. Для маринадов, засолки, домашней горчицы и рыбы.'],

    ['turmeric', 'Куркума', 'roots', 'Индия', 110, 0, 4.8, 604, 'хит', '#E0A019', 'Землистая, слегка горькая, с имбирной теплотой и солнечным цветом. Для карри, риса и золотого молока.'],
    ['ginger', 'Имбирь молотый', 'roots', 'Вьетнам', 130, 2, 4.6, 287, null, '#D7B36A', 'Жгучий, лимонный, согревающий. Для пряников, чая, маринадов и азиатских супов.'],
    ['galangal', 'Галангал', 'roots', 'Таиланд', 220, 2, 4.5, 58, 'редкость', '#C9A57A', 'Хвойно-цитрусовый родственник имбиря. Без него не бывает настоящих супов том ям и том кха.'],
    ['cinnamon', 'Корица цейлонская', 'roots', 'Шри-Ланка', 240, 0, 4.9, 341, 'хит', '#A0612F', 'Тонкие ломкие пластинки с цветочной сладостью, без резкости кассии. Для выпечки, каш, глинтвейна и тажинов.'],
    ['bay', 'Лавровый лист', 'roots', 'Турция', 90, 0, 4.5, 166, null, '#7E8A4C', 'Отборный целый лист с бальзамическим ароматом. Для бульонов, засолки, рагу и тушёной фасоли.'],

    ['garam-masala', 'Гарам масала', 'blends', 'Индия', 180, 2, 4.8, 298, 'хит', '#8A4A25', 'Корица, кардамон, гвоздика и перец, обжаренные перед помолом. Добавляйте в самом конце готовки.'],
    ['ras-el-hanout', 'Рас-эль-ханут', 'blends', 'Марокко', 240, 1, 4.9, 176, 'хит', '#A8582B', '«Лучшее из лавки» — два десятка специй с бутонами розы. Для тажинов, кускуса и ягнятины.'],
    ['khmeli-suneli', 'Хмели-сунели', 'blends', 'Грузия', 150, 1, 4.7, 254, null, '#8D7A3A', 'Уцхо-сунели, кориандр, имеретинский шафран и травы. Для харчо, сациви, аджики и лобио.'],
    ['zaatar', 'Заатар', 'blends', 'Ливан', 210, 0, 4.8, 132, 'новинка', '#7C7A3E', 'Дикий тимьян, сумах и обжаренный кунжут. Смешайте с оливковым маслом и макайте тёплую лепёшку.'],
    ['dukkah', 'Дукка', 'blends', 'Египет', 260, 1, 4.7, 74, 'редкость', '#9C7748', 'Хрустящая смесь фундука, кунжута, кориандра и зиры. Для хлеба с маслом, салатов и запечённой моркови.'],
    ['herbes-de-provence', 'Прованские травы', 'blends', 'Франция', 140, 0, 4.6, 221, null, '#7F8656', 'Тимьян, розмарин, чабер, майоран и цветы лаванды. Для курицы, овощей на гриле и томатных соусов.'],
    ['curry', 'Карри мадрас', 'blends', 'Индия', 160, 3, 4.6, 267, null, '#C9822A', 'Яркая смесь куркумы, кориандра и чили с заметным жаром. Для курицы, нута и супов на кокосовом молоке.'],

    ['saffron', 'Шафран иранский', 'exotic', 'Иран', 14900, 0, 5.0, 412, 'редкость', '#C8321C', 'Длинные нити сорта сарголь высшей категории: медовый, сенной аромат и золотой цвет. Для паэльи, ризотто и плова.'],
    ['vanilla', 'Ваниль бурбон', 'exotic', 'Мадагаскар', 3900, 0, 4.9, 187, 'редкость', '#3A2416', 'Маслянистые стручки с кристаллами ванилина. Для крем-брюле, мороженого, выпечки и сливочных соусов к рыбе.'],
    ['star-anise', 'Бадьян', 'exotic', 'Вьетнам', 190, 0, 4.7, 149, null, '#7A3B1E', 'Звёздочки с глубоким лакричным ароматом. В глинтвейн, суп фо, утку и сливовое варенье.'],
    ['clove', 'Гвоздика', 'exotic', 'Мадагаскар', 210, 1, 4.6, 173, null, '#4B2615', 'Бутоны с жгучей сладостью и древесной глубиной. Для маринадов, глинтвейна, запечённого окорока и пряников.'],
    ['nutmeg', 'Мускатный орех', 'exotic', 'Гренада', 260, 0, 4.8, 158, null, '#9B6B43', 'Целые орехи — натирайте прямо перед подачей. Тёплая сладость для бешамеля, пюре, тыквы и эгг-нога.'],
    ['cardamom', 'Кардамон зелёный', 'exotic', 'Гватемала', 420, 0, 4.9, 265, 'хит', '#7E9A4E', 'Эвкалипт, цитрус и мята в одной коробочке. Для кофе по-арабски, масала-чая, булочек и плова.'],

    ['tellicherry', 'Перец чёрный теллишери', 'saltpepper', 'Индия', 170, 2, 4.9, 433, 'хит', '#2E2018', 'Крупные спелые горошины с Малабарского побережья: цитрус, смола и уверенный жар. Мелите прямо перед подачей.'],
    ['white-pepper', 'Перец белый', 'saltpepper', 'Вьетнам', 190, 2, 4.4, 94, null, '#D8C9A6', 'Очищенные зёрна с землистым, чуть ферментированным ароматом. Для светлых соусов, пюре и азиатских супов.'],
    ['allspice', 'Перец душистый', 'saltpepper', 'Ямайка', 150, 0, 4.6, 138, null, '#5C3A22', 'Аромат гвоздики, корицы и муската в одной горошине. Для маринадов, холодца и ямайской курицы джерк.'],
    ['pink-pepper', 'Перец розовый', 'saltpepper', 'Бразилия', 260, 0, 4.5, 81, 'новинка', '#C7546B', 'Ягоды шинуса — сладкие, смолистые, почти не острые. Для рыбы, десертов, сливочных соусов и игристого.'],
    ['sichuan', 'Перец сычуаньский', 'saltpepper', 'Китай', 290, 3, 4.7, 112, 'редкость', '#8E3324', 'Не жжёт, а покалывает: цитрусовое онемение «ма». Для мапо тофу, курицы гунбао и острой лапши.'],
    ['smoked-salt', 'Соль копчёная', 'saltpepper', 'Дания', 160, 0, 4.8, 203, 'хит', '#6B4A33', 'Морская соль, 48 часов копчённая на ольховой щепе. Для стейков, лосося, печёного картофеля и карамели.'],

    ['garlic', 'Чеснок, гранулы', 'veg', 'Китай', 100, 1, 4.6, 322, 'хит', '#E6D3A3', 'Сладкий, обжаренный вкус без горечи. Для маринадов, соусов, гренок и картофеля фри.'],
    ['onion', 'Лук сушёный', 'veg', 'Египет', 90, 0, 4.4, 141, null, '#E3C98E', 'Хлопья с карамельной сладостью. Для супов, фарша, соусов и домашних крекеров.'],
    ['paprika', 'Паприка сладкая', 'veg', 'Венгрия', 130, 0, 4.7, 290, null, '#C8402A', 'Яркая, фруктовая, с бархатной сладостью. Для гуляша, курицы паприкаш и маринадов.'],
    ['pimenton', 'Паприка копчёная', 'veg', 'Испания', 170, 1, 4.9, 356, 'хит', '#A3301F', 'Пиментон де ла Вера, копчённый на дубовых дровах. Для чоризо, паэльи, фасоли и запечённого картофеля.'],
    ['sumac', 'Сумах', 'veg', 'Турция', 170, 0, 4.8, 167, 'новинка', '#8E2B2E', 'Терпкий, лимонный, ягодный. Посыпьте маринованный лук, кебаб, фаттуш и шашлык.'],
    ['lemongrass', 'Лемонграсс', 'veg', 'Таиланд', 160, 0, 4.5, 66, null, '#B8B45E', 'Свежий цитрус с имбирными нотами. Для том яма, карри, чая и маринадов к рыбе.']
  ];

  // [долгота, широта, dx подписи, dy подписи, выравнивание]
  const COUNTRIES = {
    'Мексика': [-102, 23, 0, 18, 'middle'], 'Гватемала': [-90.4, 15.6, -8, 16, 'end'], 'Ямайка': [-77.3, 18.1, 8, -8, 'start'],
    'Гренада': [-61.7, 12.1, 8, 12, 'start'], 'Бразилия': [-52, -10, 0, 18, 'middle'], 'Канада': [-100, 56, 0, -10, 'middle'],
    'Дания': [9.5, 56, -8, -6, 'end'], 'Франция': [2.4, 46.6, -8, 4, 'end'], 'Испания': [-3.7, 40.2, -8, 6, 'end'],
    'Венгрия': [19.5, 47.2, 6, -8, 'start'], 'Албания': [20, 41.1, -8, 14, 'end'], 'Греция': [22, 39, 2, 16, 'middle'],
    'Турция': [35, 39, 6, -8, 'start'], 'Грузия': [43.4, 42.2, 8, -6, 'start'], 'Ливан': [35.8, 33.9, -8, 4, 'end'],
    'Египет': [30.8, 26.8, -6, 14, 'end'], 'Марокко': [-6.5, 31.8, -8, 6, 'end'], 'Иран': [53.7, 32.4, 8, 4, 'start'],
    'Индия': [78.9, 21, 8, 4, 'start'], 'Шри-Ланка': [80.7, 7.9, 8, 10, 'start'], 'Китай': [104, 35, 0, -10, 'middle'],
    'Таиланд': [101, 15.8, -8, 4, 'end'], 'Вьетнам': [108.3, 14.1, 8, 6, 'start'], 'Мадагаскар': [46.9, -18.8, 8, 4, 'start']
  };

  const round10 = n => Math.round(n / 10) * 10;
  const SIZES = [50, 100, 250];
  const price = (p, size) => size === 250 ? round10(p.price * 5 * 0.85) : size === 100 ? round10(p.price * 2 * 0.94) : p.price;
  const fmt = n => n.toLocaleString('ru-RU') + '\u00a0₽';
  const plural = (n, f) => { const a = Math.abs(n) % 100, b = a % 10; return f[a > 10 && a < 20 ? 2 : b > 1 && b < 5 ? 1 : b === 1 ? 0 : 2]; };
  const BADGE_COLOR = { 'хит': '#C2452D', 'новинка': '#4F5A2A', 'редкость': '#7A4A22' };
  const HEAT = [
    { name: 'Без жара', note: 'Только аромат — смело сыпьте детям и в десерты.', color: '#7A8450', light: '#B5BF85' },
    { name: 'Тепло', note: 'Лёгкое покалывание, которое чувствуется лишь в послевкусии.', color: '#B59A2E', light: '#E3C766' },
    { name: 'Пикантно', note: 'Заметный жар, который согревает, но не мешает вкусу.', color: '#E9A13B', light: '#F0B65E' },
    { name: 'Остро', note: 'Жар выходит на первый план — для тех, кто любит погорячее.', color: '#D9742E', light: '#F09155' },
    { name: 'Жарко', note: 'Огонь, который нарастает с каждой ложкой. Дозируйте щепотками.', color: '#C2452D', light: '#F2735A' },
    { name: 'Пламя', note: 'Экстремальный уровень. Работайте в перчатках и держите рядом молоко.', color: '#E23B2E', light: '#FF6A5C' }
  ];

  /* ---------- иллюстрации (inline SVG → data URI) ---------- */
  const enc = s => 'data:image/svg+xml,' + encodeURIComponent(s.replace(/\s+/g, ' '));
  function mix(hex, t) {
    const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
    const k = t > 0 ? 255 : 0, a = Math.abs(t);
    r = Math.round(r + (k - r) * a); g = Math.round(g + (k - g) * a); b = Math.round(b + (k - b) * a);
    return '#' + ((1 << 24) | (r << 16) | (g << 8) | b).toString(16).slice(1);
  }
  const X = 'xmlns="http://www.w3.org/2000/svg"';
  function jar(c) {
    const l = mix(c, 0.3), d = mix(c, -0.3), dd = mix(c, -0.55);
    const wave = 'M22 62 Q41 54 60 62 T98 62 V124 A14 14 0 0 1 84 138 H36 A14 14 0 0 1 22 124 Z';
    let ridges = ''; for (let x = 32; x <= 88; x += 6) ridges += `M${x} 25v12`;
    return enc(`<svg ${X} viewBox="0 0 120 150">
      <defs>
        <linearGradient id="f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${l}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${d}"/></linearGradient>
        <linearGradient id="s" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".2" stop-color="#fff" stop-opacity=".05"/><stop offset=".82" stop-color="#2A1A10" stop-opacity="0"/><stop offset="1" stop-color="#2A1A10" stop-opacity=".2"/></linearGradient>
        <pattern id="g" width="7" height="7" patternUnits="userSpaceOnUse"><circle cx="1.5" cy="2" r="1" fill="${dd}" fill-opacity=".5"/><circle cx="5" cy="5.5" r=".8" fill="${l}" fill-opacity=".75"/></pattern>
      </defs>
      <ellipse cx="60" cy="144" rx="44" ry="5" fill="#2A1A10" opacity=".16"/>
      <rect x="18" y="36" width="84" height="106" rx="18" fill="#FFF8EC" fill-opacity=".6" stroke="#2A1A10" stroke-opacity=".25" stroke-width="1.5"/>
      <path d="${wave}" fill="url(#f)"/><path d="${wave}" fill="url(#g)"/>
      <rect x="30" y="80" width="60" height="40" rx="3" fill="#EEDDBB" stroke="#8C5A33" stroke-opacity=".6"/>
      <rect x="30" y="80" width="60" height="7" fill="${c}"/>
      <rect x="38" y="94" width="44" height="3.5" rx="1.75" fill="#2A1A10" opacity=".6"/>
      <rect x="44" y="102" width="32" height="3" rx="1.5" fill="#8C5A33" opacity=".55"/>
      <circle cx="60" cy="112" r="3" fill="${c}"/>
      <rect x="18" y="36" width="84" height="106" rx="18" fill="url(#s)"/>
      <rect x="26" y="20" width="68" height="18" rx="5" fill="#2A1A10"/>
      <path d="${ridges}" stroke="#4A3020" stroke-width="1.6"/>
      <rect x="26" y="20" width="68" height="5" rx="2.5" fill="#5A3B26"/>
      <rect x="22" y="35" width="76" height="6" rx="3" fill="#3B2617"/>
    </svg>`);
  }
  const ART = {};
  ART.anise = enc(`<svg ${X} viewBox="0 0 100 100">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<g transform="rotate(${i * 45} 50 50)"><path d="M50 50 C43 38 43 18 50 7 C57 18 57 38 50 50Z" fill="#7A3B1E" stroke="#4B2615" stroke-width="1.5"/><ellipse cx="50" cy="27" rx="3.2" ry="5.5" fill="#D9A62E"/></g>`).join('')}<circle cx="50" cy="50" r="5" fill="#4B2615"/></svg>`);
  ART.cinnamon = enc(`<svg ${X} viewBox="0 0 100 100">${[30, 52].map(y => `<g transform="rotate(-28 50 50)"><rect x="6" y="${y}" width="86" height="17" rx="8.5" fill="#A0612F"/><rect x="10" y="${y + 2}" width="76" height="4" rx="2" fill="#C98A52"/><ellipse cx="88" cy="${y + 8.5}" rx="5.5" ry="8.5" fill="#6E4220"/><path d="M89 ${y + 4} a4 4 0 1 1 -3 7" stroke="#C98A52" stroke-width="1.6" fill="none"/></g>`).join('')}</svg>`);
  ART.pepper = enc(`<svg ${X} viewBox="0 0 100 100"><circle cx="50" cy="50" r="40" fill="#2E2018"/><path d="M24 40 q14 -10 26 2 t28 -4 M22 60 q18 -8 30 4 t26 0 M38 22 q6 18 -2 34" stroke="#4E3828" stroke-width="3" fill="none" stroke-linecap="round"/><ellipse cx="36" cy="32" rx="10" ry="6" fill="#fff" opacity=".18" transform="rotate(-30 36 32)"/></svg>`);
  ART.peppers = enc(`<svg ${X} viewBox="0 0 100 100">${[[34, 40, 20, '#2E2018'], [64, 34, 16, '#C7546B'], [62, 66, 18, '#2E2018'], [32, 72, 14, '#D8C9A6']].map(([x, y, r, c]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/><path d="M${x - r * .6} ${y} q${r * .6} -${r * .4} ${r * 1.2} 0" stroke="${mix(c, c === '#D8C9A6' ? -0.25 : 0.2)}" stroke-width="2" fill="none"/><circle cx="${x - r * .35}" cy="${y - r * .4}" r="${r * .22}" fill="#fff" opacity=".25"/>`).join('')}<rect x="80" y="76" width="8" height="8" rx="1" fill="#F6EEDF" stroke="#8C5A33" transform="rotate(20 84 80)"/><rect x="12" y="18" width="7" height="7" rx="1" fill="#F6EEDF" stroke="#8C5A33" transform="rotate(-15 15 21)"/></svg>`);
  ART.chili = enc(`<svg ${X} viewBox="0 0 100 100"><path d="M22 24 C34 18 44 26 50 40 C58 60 70 74 94 84 C66 96 38 86 26 66 C18 52 15 34 22 24Z" fill="#C2452D"/><path d="M30 32 C36 30 41 34 45 42" stroke="#EE7A5C" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/><path d="M14 28 Q20 16 32 22 Q26 30 14 28Z" fill="#5B6335"/><path d="M22 22 C18 14 22 7 32 5" stroke="#7A8450" stroke-width="5" fill="none" stroke-linecap="round"/></svg>`);
  ART.leaf = enc(`<svg ${X} viewBox="0 0 100 100"><path d="M10 90 C18 40 50 12 92 8 C90 50 60 86 10 90Z" fill="#7A8450"/><path d="M10 90 C36 64 62 38 90 10" stroke="#4F5A2A" stroke-width="2.5" fill="none"/><path d="M34 66 l-4 -14 M48 52 l-3 -16 M62 38 l-1 -14 M40 60 l14 2 M54 46 l15 1 M68 32 l12 0" stroke="#4F5A2A" stroke-width="1.6" fill="none" stroke-linecap="round" opacity=".7"/></svg>`);
  ART.cardamom = enc(`<svg ${X} viewBox="0 0 100 100"><g transform="rotate(32 50 50)"><path d="M50 8 C72 24 72 74 50 93 C28 74 28 24 50 8Z" fill="#8FA35A"/><path d="M50 14 C58 34 58 70 50 88 M42 22 C38 44 40 70 46 86" stroke="#66773A" stroke-width="2" fill="none"/><path d="M50 8 V2" stroke="#66773A" stroke-width="3" stroke-linecap="round"/></g></svg>`);
  ART.seeds = enc(`<svg ${X} viewBox="0 0 100 100">${[[30, 34, -30], [58, 26, 20], [74, 52, 70], [44, 60, -10], [24, 72, 40], [64, 78, -40]].map(([x, y, r]) => `<g transform="translate(${x} ${y}) rotate(${r})"><ellipse rx="6" ry="15" fill="#8B6A3E"/><path d="M0 -13 V13 M-3 -10 V10" stroke="#5E4426" stroke-width="1.2"/></g>`).join('')}</svg>`);
  ART.bowl = enc(`<svg ${X} viewBox="0 0 100 100"><path d="M18 54 C24 26 76 26 82 54Z" fill="#E9A13B"/><path d="M34 40 C40 30 60 30 66 40Z" fill="#C2452D"/>${[[30, 48], [44, 44], [58, 48], [70, 50], [50, 36], [38, 50]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2" fill="#7A3B1E"/>`).join('')}<path d="M8 54 H92 C90 78 72 92 50 92 C28 92 10 78 8 54Z" fill="#8C5A33"/><path d="M8 54 H92" stroke="#6E4220" stroke-width="4" stroke-linecap="round"/><path d="M20 66 C30 74 44 78 60 76" stroke="#B07A4A" stroke-width="3" fill="none" stroke-linecap="round"/></svg>`);
  ART.garlic = enc(`<svg ${X} viewBox="0 0 100 100"><path d="M50 10 C54 22 62 27 72 34 C90 47 88 78 66 86 C58 90 42 90 34 86 C12 78 10 47 28 34 C38 27 46 22 50 10Z" fill="#F3E6C8" stroke="#8C5A33" stroke-width="2.2"/><path d="M50 26 C43 48 43 70 50 88 M50 26 C58 48 60 70 57 88 M37 38 C29 54 31 74 40 86 M64 38 C72 54 71 72 64 85" stroke="#C9A57A" stroke-width="2" fill="none"/><path d="M44 92 h12" stroke="#8C5A33" stroke-width="3" stroke-linecap="round"/></svg>`);
  ART.chiliOn = enc(`<svg ${X} viewBox="0 0 24 24"><path d="M5 6 C8 4 10 6 11.5 9 C13.5 14 16 17 22 19.5 C15.5 22.5 9 20.5 6 15.5 C4 12 3.5 8 5 6Z" fill="#E23B2E"/><path d="M5 6 C4 4 5 2 7.5 1.5" stroke="#5B6335" stroke-width="1.8" fill="none" stroke-linecap="round"/></svg>`);
  ART.chiliOff = enc(`<svg ${X} viewBox="0 0 24 24"><path d="M5 6 C8 4 10 6 11.5 9 C13.5 14 16 17 22 19.5 C15.5 22.5 9 20.5 6 15.5 C4 12 3.5 8 5 6Z" fill="none" stroke="#B99873" stroke-width="1.4"/></svg>`);
  ART.roast = enc(`<svg ${X} viewBox="0 0 220 220"><path d="M70 50 q-12 -14 0 -28 t0 -26 M100 46 q-12 -14 0 -28 t0 -26 M130 50 q-12 -14 0 -28 t0 -26" stroke="#C9A57A" stroke-width="4" fill="none" stroke-linecap="round" opacity=".7" transform="translate(0 20)"/><rect x="160" y="128" width="58" height="16" rx="8" fill="#2A1A10"/><circle cx="100" cy="136" r="76" fill="#2A1A10"/><circle cx="100" cy="136" r="64" fill="#3E2A1C"/>${Array.from({ length: 34 }, (_, i) => { const a = i * 2.399, r = 8 + 50 * Math.sqrt((i + .5) / 34); const x = (100 + Math.cos(a) * r).toFixed(1), y = (136 + Math.sin(a) * r).toFixed(1); const c = ['#8B6A3E', '#B08A4E', '#E9A13B', '#6E4220'][i % 4]; return `<ellipse cx="${x}" cy="${y}" rx="3.4" ry="7" fill="${c}" transform="rotate(${(i * 47) % 180} ${x} ${y})"/>`; }).join('')}</svg>`);
  ART.grind = enc(`<svg ${X} viewBox="0 0 220 220"><ellipse cx="110" cy="112" rx="76" ry="18" fill="#6E4220"/><ellipse cx="110" cy="112" rx="63" ry="12" fill="#E9A13B"/><ellipse cx="96" cy="110" rx="22" ry="5" fill="#F3C06A"/><rect x="118" y="6" width="26" height="128" rx="13" fill="#C9A57A" transform="rotate(26 131 70)"/><rect x="122" y="10" width="7" height="110" rx="3.5" fill="#E2C69E" transform="rotate(26 131 70)"/><path d="M34 112 H186 C184 166 154 204 110 204 C66 204 36 166 34 112Z" fill="#8C5A33"/><path d="M52 136 C66 160 92 172 124 170" stroke="#B07A4A" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="78" y="200" width="64" height="12" rx="6" fill="#6E4220"/></svg>`);
  ART.pack = jar('#E9A13B');
  ART.emptyJar = enc(`<svg ${X} viewBox="0 0 120 150"><rect x="18" y="36" width="84" height="106" rx="18" fill="#FFF8EC" fill-opacity=".7" stroke="#8C5A33" stroke-opacity=".5" stroke-width="1.5" stroke-dasharray="5 5"/><rect x="26" y="20" width="68" height="18" rx="5" fill="#8C5A33" opacity=".5"/><circle cx="60" cy="96" r="14" fill="none" stroke="#8C5A33" stroke-width="3" opacity=".55"/><path d="M70 106 l12 12" stroke="#8C5A33" stroke-width="4" stroke-linecap="round" opacity=".55"/></svg>`);

  const catById = {}; CATEGORIES.forEach(c => { catById[c.id] = c; c.icon = ART[c.art]; });
  const PRODUCTS = RAW.map(([id, name, cat, country, p50, heat, rating, reviews, badge, color, desc]) => ({
    id, name, cat, catName: catById[cat].name, country, price: p50, heat, rating, reviews, badge, color, desc,
    use: catById[cat].use, pop: Math.round(reviews * rating), jar: jar(color),
    search: (name + ' ' + desc + ' ' + country + ' ' + catById[cat].name).toLowerCase()
  }));
  const byId = {}; PRODUCTS.forEach(p => { byId[p.id] = p; });
  CATEGORIES.forEach(c => { c.count = PRODUCTS.filter(p => p.cat === c.id).length; });

  /* ---------- корзина ---------- */
  const KEY = 'shafran-dym-cart-v1';
  const reduced = () => window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const emit = (name, detail) => window.dispatchEvent(new CustomEvent(name, { detail }));
  function load() {
    try { const v = JSON.parse(localStorage.getItem(KEY) || '[]'); return Array.isArray(v) ? v.filter(i => byId[i.id] && SIZES.includes(i.size) && i.qty > 0) : []; }
    catch (e) { return []; }
  }
  let items = load();
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(items)); } catch (e) { } emit('sd:cart'); };
  window.addEventListener('storage', e => { if (e.key === KEY) { items = load(); emit('sd:cart'); } });
  const keyOf = (id, size) => id + '@' + size;

  function fly(src, color) {
    const btn = document.getElementById('sd-cart-btn');
    if (!src || !btn || reduced() || !src.getBoundingClientRect) return;
    const a = src.getBoundingClientRect(), b = btn.getBoundingClientRect();
    const dot = document.createElement('div');
    const sx = a.left + a.width / 2 - 11, sy = a.top + a.height / 2 - 11, dx = b.left + b.width / 2 - 11 - sx, dy = b.top + b.height / 2 - 11 - sy;
    dot.style.cssText = `position:fixed;left:${sx}px;top:${sy}px;width:22px;height:22px;border-radius:50%;z-index:200;pointer-events:none;background:radial-gradient(circle at 35% 30%, ${mix(color, 0.35)}, ${color} 60%, ${mix(color, -0.3)});box-shadow:0 6px 14px -4px rgba(42,26,16,.5), 0 0 0 2px #F6EEDF;will-change:transform`;
    document.body.appendChild(dot);
    const anim = dot.animate([
      { transform: 'translate(0,0) scale(1)' },
      { transform: `translate(${dx * 0.45}px, ${Math.min(dy, 0) - 90}px) scale(1.15)`, offset: 0.45 },
      { transform: `translate(${dx}px, ${dy}px) scale(.35)`, opacity: 0.6 }
    ], { duration: 720, easing: 'cubic-bezier(.45,.05,.35,1)' });
    anim.onfinish = () => { dot.remove(); btn.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], { duration: 320, easing: 'ease-out' }); };
  }

  const cart = {
    items: () => items.map(i => ({ ...i, key: keyOf(i.id, i.size), p: byId[i.id], unit: price(byId[i.id], i.size), total: price(byId[i.id], i.size) * i.qty })),
    count: () => items.reduce((s, i) => s + i.qty, 0),
    totals() {
      const subtotal = items.reduce((s, i) => s + price(byId[i.id], i.size) * i.qty, 0);
      const delivery = subtotal === 0 || subtotal >= 2500 ? 0 : 290;
      return { subtotal, delivery, total: subtotal + delivery, toFree: Math.max(0, 2500 - subtotal) };
    },
    add(id, size, qty, srcEl) {
      const p = byId[id]; if (!p) return;
      size = SIZES.includes(size) ? size : 50; qty = Math.max(1, qty || 1);
      const ex = items.find(i => i.id === id && i.size === size);
      if (ex) ex.qty = Math.min(99, ex.qty + qty); else items.push({ id, size, qty });
      save(); fly(srcEl, p.color);
      emit('sd:toast', { msg: `«${p.name}», ${size} г — в корзине`, kind: 'add' });
    },
    setQty(key, qty) {
      const it = items.find(i => keyOf(i.id, i.size) === key); if (!it) return;
      if (qty <= 0) return cart.remove(key);
      it.qty = Math.min(99, qty); save();
    },
    remove(key) {
      const idx = items.findIndex(i => keyOf(i.id, i.size) === key); if (idx < 0) return;
      const [it] = items.splice(idx, 1); save();
      emit('sd:toast', { msg: `«${byId[it.id].name}» удалён из корзины`, undo: () => { if (!items.find(i => keyOf(i.id, i.size) === key)) { items.splice(Math.min(idx, items.length), 0, it); save(); } } });
    },
    clear() { items = []; save(); },
    open() { emit('sd:open-cart'); }
  };

  window.SD = { CATEGORIES, PRODUCTS, COUNTRIES, HEAT, SIZES, BADGE_COLOR, ART, byId, catById, price, fmt, plural, mix, cart, reduced, toast: (msg) => emit('sd:toast', { msg }) };
  window.dispatchEvent(new Event('sd:ready'));
})();
