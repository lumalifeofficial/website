import { Product } from '../types';

export const BRAND_LOGO_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrAf7k4cfq0Qg_FjFAlOXoq8kRrdphfVZc7g7sezViDLG7GkRjKC9DMnISWo_UgVux1feO75Kho7Hrf438jaS1VFxO60usdLzphbMuvhrvE5zKx1V60I0BEC3oofyiJFrIcgGE4F780pDfLoIMDA5LKiIFhEKxiRjoClmgjNfrV6RVlrQyqr7dPu93HW0_rTBpodJMqolGaZgJTS6IdwrIx8ZqnooJ9oum0gpzChWwo_bbO_f8FTFGCO6KY';

export const WHATSAPP_NUMBER = '60198688608';
export const SUPPORT_EMAIL = 'lumaalife@gmail.com';
export const FREE_SHIPPING_THRESHOLD = 50;

export const BESTSELLER_IDS = ['ak-01', 'tb-03', 'cl-04'];

export const PRODUCTS: Product[] = [
  {
    id: 'ak-01',
    sku: 'SKU-AK01',
    name: '小熊软糖亚克力钥匙扣',
    en: 'Acrylic Keychain',
    category: '饰品挂件',
    categoryEn: 'Accessories',
    designer: 'Mochi Bear IP',
    price: 18,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrA7rpWlDyBp4d97aDFlQQiahQHA0CROC-XnwQvu8MqDdcYN9QpBfhfMZNn-6RmLJjXeab3jYLstI025xXEnjFg8gk_x2BMkGpQVh5pXIrF7E_aK9ZK_F5MsSvM-o_pYj6Nd50-BOXoV62-vMp4Z1E1ajrajX93-wuY7ZmeoVqM4q3YiHfLKdFGfZ7OcUpvB_IKyGP6W36kHahZhEg3eGyog3WFYBK4gyO52sHMoCcN3OnvWzxN8iFMkhb5jZKQKtfg',
    desc: '双面夹层高清印刷，配星星金属扣，Pre-Order 约 10–14 天出货。',
    descEn: 'Double-sided clear acrylic print with star clasp. Pre-Order ships in ~10–14 days.',
    whatIsIt:
      '这是一款高透双层夹心亚克力随身挂件，图案被封存在两层亚克力中间，日常摩擦不易掉漆，适合挂在书包、AirPods 壳或钥匙串上。',
    whatIsItEn:
      'A double-layer sandwiched clear acrylic charm with artwork sealed inside to prevent scratches—great for backpacks, earbuds, or keys.',
    material: '进口高透亚克力 + 锌合金星星扣',
    materialEn: 'Clear Double-Layer Acrylic + Star Clasp',
    size: '约 5.5 × 6.0 cm · 厚度 3.5 mm',
    leadTime: 'Pre-Order 10–14 工作日',
    leadTimeEn: 'Pre-Order 10–14 working days',
    variants: [
      { id: 'strawberry', name: '草莓红 Strawberry', nameEn: 'Strawberry Red', color: '#960928' },
      { id: 'butter', name: '奶油黄 Butter', nameEn: 'Butter Cream', color: '#F6C453' },
      { id: 'mint', name: '薄荷绿 Mint', nameEn: 'Soft Mint', color: '#6BBF9B' },
      { id: 'caramel', name: '焦糖棕 Caramel', nameEn: 'Caramel Bear', color: '#8C5A3C' },
    ],
  },
  {
    id: 'pc-02',
    sku: 'SKU-PC02',
    name: '奶油熊 PP 夹子（2枚入）',
    en: 'PP Clip Set (2 pcs)',
    category: '包袋收纳',
    categoryEn: 'Bags & Storage',
    designer: 'Mochi Bear IP',
    price: 12,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrASD8Z2jKIT1bUM5FCKMWH5GUgxpU6ur1d-DMiIJciprkciKR12eRgzKC00e64DFvttpfHLz5rg8aJImkncCSsGSdxuIL3gWh9uVc-u98qu-IY3JNzfuVcKeeCCpLasAeFuH2VQanrHpZrRAdhPWc-Dyi6Y2I1Ai7QKklMzNOtEsU4oLLFzv2TttAAQLOT3rtaB6N8AP0MO2ojSeKUQefEEQOq-0ObH0lQX3LIejEuNVORFWNxtYKl7pGU',
    desc: '强力不伤纸张防滑 PP 夹，适合手账、票据与文件夹固定。',
    descEn: 'Non-slip paper-safe PP clips, ideal for journals, receipts, and folders.',
    whatIsIt:
      '一组两枚的磨砂 PP 材质文件/零食防潮封口夹，圆润边角不刮手、不留压痕，可用于固定厚本子内页、票据或零食袋。',
    whatIsItEn:
      'A set of 2 matte PP utility clips with smooth rounded edges—holds thick journal pages, receipts, or snack bags without creasing paper.',
    material: '加厚磨砂 PP 树脂 + 不锈钢弹簧',
    materialEn: 'Matte PP Resin + Stainless Spring',
    size: '约 4.5 × 4.0 cm / 枚（2 枚入）',
    leadTime: '现货 / 1–2 工作日寄出',
    leadTimeEn: 'Ready Stock · 1–2 working days',
    variants: [
      { id: 'cream-berry', name: '奶油 + 莓果红', nameEn: 'Cream & Berry', color: '#D96B78' },
      { id: 'oat-coffee', name: '燕麦 + 拿铁棕', nameEn: 'Oat & Latte', color: '#B08968' },
      { id: 'lemon-sky', name: '柠檬黄 + 晴空蓝', nameEn: 'Lemon & Sky', color: '#7FB3D5' },
    ],
  },
  {
    id: 'tb-03',
    sku: 'SKU-TB03',
    name: 'LUMAA 刺绣帆布袋子',
    en: 'Canvas Tote Bag',
    category: '包袋收纳',
    categoryEn: 'Bags & Storage',
    designer: 'LUMAA Studio',
    price: 39,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrAnQgwr2uKoXX_Ec5BKWs6IdXKDBwTTSsFrr23mcyM77bOjHWmvP-eQvEmgY_UgKUhnr5zFhUXlJHAWOcIbnCKo_yLPQUcRxQZTHI3xvuaEOicR-5ahxftc3vxKp9t6xWAbWCbP19mX0jtxMBZpPyBZO-wM04QKVQyleLNpTGlx083eXIEpspwG2d5vG50ouc0QGef4j6YeWA-6MJviW45pEwoazZjBXluz44D-vgNu6R9A3PD2kzdwH-R7',
    desc: '12 安厚实纯棉帆布，内附暗袋与小熊红丝带刺绣徽章。',
    descEn: 'Heavyweight 12oz cotton canvas with inner pocket and embroidered bear badge.',
    whatIsIt:
      '大容量日常通勤与上课帆布托特包，可轻松装下 14 寸笔电、A4 文件夹与水壶，内侧配有拉链暗袋收纳门禁卡与口红。',
    whatIsItEn:
      'A spacious everyday canvas tote that fits a 14-inch laptop, A4 folders, and a bottle, complete with an inner zip pocket for keys and cards.',
    material: '12oz 加厚纯棉帆布 + 立体毛巾绣章',
    materialEn: '12oz Cotton Canvas + Embroidered Patch',
    size: '38 × 34 × 10 cm（肩带高 26 cm）',
    leadTime: 'Pre-Order 10–14 工作日',
    leadTimeEn: 'Pre-Order 10–14 working days',
    variants: [
      { id: 'natural', name: '原色胚布 Natural', nameEn: 'Natural Canvas', color: '#EFE5D5' },
      { id: 'berry', name: '莓果酒红 Berry Red', nameEn: 'Berry Red', color: '#960928' },
      { id: 'cocoa', name: '可可深棕 Cocoa', nameEn: 'Cocoa Brown', color: '#5C4033' },
      { id: 'charcoal', name: '炭黑百搭 Charcoal', nameEn: 'Charcoal Black', color: '#2E2B29' },
    ],
  },
  {
    id: 'cl-04',
    sku: 'SKU-CL04',
    name: 'IP 四季桌面日历',
    en: 'Desk Calendar',
    category: '桌面文具',
    categoryEn: 'Stationery',
    designer: 'Studio Butter',
    price: 28,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCOsi24Dqf-NLCM6oePCbU-wL29Rqd0D7KQ0EFbIN4FY_pHTHyN9L7ZQfTotF_i9BfWz0Qo_tk3U4e1CVe2js8n2VCG6nKvq7m3ZlcJo8VGzL9dSKFh12lzuhBWmNqTbomIfm4m-hkV-nJgpnqZrm4FCh9ybekPIX0CI-dcLr0K9AzfbihF4s0vxWvtI9mzKE-HhXfGSGEypeK7AxaWhmAcTMVh1I17tN0FH4r_oMJ9mzBfOE6Y9F0C7OSBSNic',
    desc: '12 个月不同合作插画主题，300g 特种纸搭配稳固立式底座。',
    descEn: '12 illustrated monthly spreads on 300g art paper with sturdy standing base.',
    whatIsIt:
      '双面印刷立式桌面月历：正面为每月治愈插画与日期格，背面设有待办事项与月度计划栏，适合摆放在书桌与办公位。',
    whatIsItEn:
      'A dual-sided standing desk calendar featuring monthly illustrations on the front and a clean to-do planner grid on the back.',
    material: '300g 哑粉特种纸 + 加厚牛皮纸底座',
    materialEn: '300g Art Card + Rigid Kraft Stand',
    size: '16 × 19 cm（立式双线圈）',
    leadTime: '现货 / 1–2 工作日寄出',
    leadTimeEn: 'Ready Stock · 1–2 working days',
    variants: [
      { id: 'butter-edition', name: '经典奶油黄款', nameEn: 'Classic Butter', color: '#F7D774' },
      { id: 'rose-edition', name: '玫瑰红限定款', nameEn: 'Rose Edition', color: '#C84B61' },
      { id: 'sage-edition', name: '鼠尾草绿款', nameEn: 'Sage Green', color: '#84A98C' },
    ],
  },
  {
    id: 'fd-05',
    sku: 'SKU-FD05',
    name: 'A4 透明插画文件夹',
    en: 'A4 Document Folder',
    category: '包袋收纳',
    categoryEn: 'Bags & Storage',
    designer: 'Studio Butter',
    price: 14,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrCOsi24Dqf-NLCM6oePCbU-wL29Rqd0D7KQ0EFbIN4FY_pHTHyN9L7ZQfTotF_i9BfWz0Qo_tk3U4e1CVe2js8n2VCG6nKvq7m3ZlcJo8VGzL9dSKFh12lzuhBWmNqTbomIfm4m-hkV-nJgpnqZrm4FCh9ybekPIX0CI-dcLr0K9AzfbihF4s0vxWvtI9mzKE-HhXfGSGEypeK7AxaWhmAcTMVh1I17tN0FH4r_oMJ9mzBfOE6Y9F0C7OSBSNic',
    desc: '双层分类内页防折痕，轻松收纳试卷、合同与手账贴纸。',
    descEn: 'Dual-pocket crease-resistant folder for notes, documents, and sticker sheets.',
    whatIsIt:
      'A4 尺寸双夹层 PP 资料袋，防水防污，适合分类整理课堂讲义、工作合同、票据或全套手账贴纸。',
    whatIsItEn:
      'An A4 dual-pocket waterproof PP document folder designed to keep lecture notes, contracts, and sticker sheets neat and crease-free.',
    material: '0.2mm 环保磨砂 PP 材质',
    materialEn: '0.2mm Matte Eco PP',
    size: '22 × 31 cm（标准 A4）',
    leadTime: '现货 / 1–2 工作日寄出',
    leadTimeEn: 'Ready Stock · 1–2 working days',
    variants: [
      { id: 'clear-cream', name: '透白奶油款', nameEn: 'Clear Cream', color: '#F5EFE6' },
      { id: 'blush-pink', name: '蜜桃粉款', nameEn: 'Blush Pink', color: '#F2B5C4' },
      { id: 'sky-blue', name: '晴空蓝款', nameEn: 'Sky Blue', color: '#9CC5E8' },
    ],
  },
  {
    id: 'mg-06',
    sku: 'SKU-MG06',
    name: '亚克力磁吸冰箱贴',
    en: 'Magnetic Fridge Magnet',
    category: '饰品挂件',
    categoryEn: 'Accessories',
    designer: 'Mochi Bear IP',
    price: 15,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrASD8Z2jKIT1bUM5FCKMWH5GUgxpU6ur1d-DMiIJciprkciKR12eRgzKC00e64DFvttpfHLz5rg8aJImkncCSsGSdxuIL3gWh9uVc-u98qu-IY3JNzfuVcKeeCCpLasAeFuH2VQanrHpZrRAdhPWc-Dyi6Y2I1Ai7QKklMzNOtEsU4oLLFzv2TttAAQLOT3rtaB6N8AP0MO2ojSeKUQefEEQOq-0ObH0lQX3LIejEuNVORFWNxtYKl7pGU',
    desc: '强力隐形磁铁吸附稳固，装点冰箱与桌面洞洞板。',
    descEn: 'Strong concealed magnet to brighten fridges, lockers, and desk pegboards.',
    whatIsIt:
      '内嵌强力钕磁铁的立体异形亚克力磁贴，可牢牢吸住明信片、购物清单与拍立得照片，不滑落。',
    whatIsItEn:
      'A die-cut acrylic fridge magnet with an embedded neodymium magnet strong enough to hold postcards, notes, and polaroids.',
    material: '3mm 亚克力 + 内嵌强力磁铁',
    materialEn: '3mm Acrylic + Embedded Magnet',
    size: '约 5.0 × 5.2 cm',
    leadTime: '现货 / 1–2 工作日寄出',
    leadTimeEn: 'Ready Stock · 1–2 working days',
    variants: [
      { id: 'mochi-hug', name: '抱抱熊款（奶白）', nameEn: 'Hugging Bear (Cream)', color: '#F3E5AB' },
      { id: 'berry-wave', name: '招手熊款（莓红）', nameEn: 'Waving Bear (Berry)', color: '#B22242' },
      { id: 'matcha-nap', name: '午睡熊款（抹茶）', nameEn: 'Napping Bear (Matcha)', color: '#88B083' },
    ],
  },
  {
    id: 'id-07',
    sku: 'SKU-ID07',
    name: '可伸缩学生牌卡套',
    en: 'Retractable ID Holder',
    category: '饰品挂件',
    categoryEn: 'Accessories',
    designer: 'Mochi Bear IP',
    price: 22,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrD6nrLY9sXiBnnibXKK_vdt6FsVZrRJ3m5JKEkyihjOgPxLWLiJrg91Zq4Zc8LmUIUd_3EFffgcr8dqfvWeW5aZ2IQZtqF_TAcVzZlxR5hm1cC3KWjIip5VK6ugtdtlm6ZwJjfeyxShnBjkVSal1NuhswRhqmBCiUwZrhsX6L0zrtoa7N0EC6VGk-jPF99Uks6Dr6jBZxvSBG7zZTVHFu2b8PUQo836odwkYC3HB7_4zQHF7bq8GNr6VA',
    desc: '60cm 顺滑伸缩易拉扣，保护学生证、门禁卡与公交卡。',
    descEn: 'Smooth 60cm retractable reel to protect student IDs, access & transit cards.',
    whatIsIt:
      '滑盖式硬壳卡套搭配 60cm 伸缩易拉扣与挂绳扣环，刷门禁或搭 MRT/LRT 时一拉即刷，无需摘下卡套。',
    whatIsItEn:
      'A slide-open hard ID card case with a 60cm retractable reel—tap access gates or transit readers smoothly without unclipping.',
    material: 'ABS 硬壳卡套 + 尼龙伸缩绳',
    materialEn: 'ABS Hard Case + Nylon Reel',
    size: '标准卡槽 8.5 × 5.4 cm（伸缩 60 cm）',
    leadTime: 'Pre-Order 7–10 工作日',
    leadTimeEn: 'Pre-Order 7–10 working days',
    variants: [
      { id: 'wine-red', name: '酒红丝带款', nameEn: 'Burgundy Ribbon', color: '#960928' },
      { id: 'oat-milk', name: '燕麦奶白款', nameEn: 'Oat Milk', color: '#E8DCCB' },
      { id: 'lavender', name: '香芋紫款', nameEn: 'Soft Lavender', color: '#B8A9C9' },
      { id: 'night-black', name: '酷黑极简款', nameEn: 'Matte Black', color: '#2F2D2E' },
    ],
  },
  {
    id: 'sn-08',
    sku: 'SKU-SN08',
    name: '日常微笑便签纸（50张）',
    en: 'Sticky Notes Pad (50s)',
    category: '桌面文具',
    categoryEn: 'Stationery',
    designer: 'Studio Butter',
    price: 10,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBVouSdmZ2QzsIBUpNItD8Hdkz_gannqU82oXdfSpzRn7xdAA438YQdBtCo1OHZCcaC7yPKwf2ue2FsPy_-9f59ZkfdKTloiO5u-DJQjOj5lEv4D637qBrp51MmATixjTG7JrrkdSdp8vKSHQ5V0FF6jRL4dKi_czgqvHWGN_DqByFsMM5SA4qmXmlGQpp6N1N9Pv-44fTFlWTPhl8rT77oJv7m8zr9XjZmGJ4maPRpBi2fZGU_9NhzBMsIiPHf',
    desc: '可重复粘贴不留残胶，书写顺滑不透墨。',
    descEn: 'Repositionable residue-free adhesive with smooth bleed-resistant paper.',
    whatIsIt:
      '每本 50 张的方形可撕自粘便签本，100g 顺滑纸面适配中性笔、圆珠笔与荧光笔，贴在屏幕边或课本上做重点提醒。',
    whatIsItEn:
      'A 50-sheet repositionable sticky note pad made with 100g smooth paper—ideal for textbook margins, monitor reminders, and journaling.',
    material: '100g 优质书写纸 + 环保水溶性背胶',
    materialEn: '100g Smooth Paper + Clean Adhesive',
    size: '8.0 × 8.0 cm（50 张/本）',
    leadTime: '现货 / 1–2 工作日寄出',
    leadTimeEn: 'Ready Stock · 1–2 working days',
    variants: [
      { id: 'butter-grid', name: '奶油方格款', nameEn: 'Butter Grid', color: '#FCE8A6' },
      { id: 'strawberry-memo', name: '草莓条纹款', nameEn: 'Strawberry Stripe', color: '#F4A6B8' },
      { id: 'mint-blank', name: '薄荷空白款', nameEn: 'Mint Blank', color: '#BCE0CE' },
    ],
  },
  {
    id: 'st-09',
    sku: 'SKU-ST09',
    name: '防水模切 IP 贴纸包',
    en: 'Die-Cut Sticker Sheet',
    category: '桌面文具',
    categoryEn: 'Stationery',
    designer: 'LUMAA & Friends',
    price: 12,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBVouSdmZ2QzsIBUpNItD8Hdkz_gannqU82oXdfSpzRn7xdAA438YQdBtCo1OHZCcaC7yPKwf2ue2FsPy_-9f59ZkfdKTloiO5u-DJQjOj5lEv4D637qBrp51MmATixjTG7JrrkdSdp8vKSHQ5V0FF6jRL4dKi_czgqvHWGN_DqByFsMM5SA4qmXmlGQpp6N1N9Pv-44fTFlWTPhl8rT77oJv7m8zr9XjZmGJ4maPRpBi2fZGU_9NhzBMsIiPHf',
    desc: '高粘防水哑光贴纸，适合装饰水杯、手机壳与笔记本。',
    descEn: 'Waterproof matte vinyl stickers for tumblers, phone cases, and journals.',
    whatIsIt:
      '整张已做好独立模切的防水 PVC 贴纸，撕下即贴不留白边，耐水洗、防刮擦，贴在保温杯、笔电或行李箱都很稳固。',
    whatIsItEn:
      'Pre-cut waterproof matte vinyl stickers ready to peel and stick—scratch-resistant for tumblers, laptops, phone cases, and luggage.',
    material: '防水哑光 PVC + 可移无痕胶',
    materialEn: 'Waterproof Matte Vinyl',
    size: 'A5 整张（含 12–15 枚独立图案）',
    leadTime: '现货 / 1–2 工作日寄出',
    leadTimeEn: 'Ready Stock · 1–2 working days',
    variants: [
      { id: 'daily-life', name: '日常咖啡馆主题', nameEn: 'Daily Cafe Pack', color: '#C68B59' },
      { id: 'party-sparkle', name: '派对闪亮主题', nameEn: 'Party Sparkle Pack', color: '#E11D48' },
      { id: 'study-club', name: '学习打卡主题', nameEn: 'Study Club Pack', color: '#5B8FB9' },
    ],
  },
  {
    id: 'nb-10',
    sku: 'SKU-NB10',
    name: '180° 平摊笔记本簿子',
    en: 'Lay-Flat Notebook',
    category: '桌面文具',
    categoryEn: 'Stationery',
    designer: 'Studio Butter',
    price: 26,
    img: 'https://lh3.googleusercontent.com/aida/ALJJyrBVouSdmZ2QzsIBUpNItD8Hdkz_gannqU82oXdfSpzRn7xdAA438YQdBtCo1OHZCcaC7yPKwf2ue2FsPy_-9f59ZkfdKTloiO5u-DJQjOj5lEv4D637qBrp51MmATixjTG7JrrkdSdp8vKSHQ5V0FF6jRL4dKi_czgqvHWGN_DqByFsMM5SA4qmXmlGQpp6N1N9Pv-44fTFlWTPhl8rT77oJv7m8zr9XjZmGJ4maPRpBi2fZGU_9NhzBMsIiPHf',
    desc: '100g 护眼米白道林纸，锁线装订可完全平摊书写。',
    descEn: '100g eye-friendly cream paper with Smyth-sewn 180° lay-flat binding.',
    whatIsIt:
      '采用裸脊锁线工艺的 A5 手账/课堂笔记本，翻开任意一页都能 180° 完全平摊不弹回，100g 纸张用钢笔或彩笔也不易透墨。',
    whatIsItEn:
      'An A5 Smyth-sewn notebook engineered to open completely flat at 180° on every page, with thick 100g cream paper that resists ink bleed.',
    material: '350g 压纹封面 + 100g 米白道林纸（160 页）',
    materialEn: 'Textured Cover + 100g Cream Paper (160p)',
    size: 'A5（14.8 × 21.0 cm）',
    leadTime: '现货 / 1–2 工作日寄出',
    leadTimeEn: 'Ready Stock · 1–2 working days',
    variants: [
      { id: 'cream-dot', name: '奶油封面 · 点阵内页', nameEn: 'Cream · Dot Grid', color: '#F6E7CB' },
      { id: 'berry-lined', name: '莓果封面 · 横线内页', nameEn: 'Berry · Lined', color: '#960928' },
      { id: 'olive-grid', name: '橄榄绿 · 方格内页', nameEn: 'Olive · Square Grid', color: '#7A9163' },
    ],
  },
];

export function getCartKey(id: string, variantId?: string): string {
  return `${id}::${variantId || 'default'}`;
}

export function getProductVariant(product: Product, variantId?: string) {
  return product.variants.find((v) => v.id === variantId) || product.variants[0];
}
