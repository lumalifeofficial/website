export interface SocialChannel {
  id: 'ig' | 'fb' | 'xhs' | 'tt' | 'tg' | 'wa';
  nameZh: string;
  nameEn: string;
  descZh: string;
  descEn: string;
  url: string;
  bgStyle: string;
}

export const SOCIAL_CHANNELS: SocialChannel[] = [
  {
    id: 'ig',
    nameZh: 'Instagram',
    nameEn: 'Instagram',
    descZh: '@lumaalife · 新品预告',
    descEn: '@lumaalife · New Drops',
    url: 'https://www.instagram.com/lumaalife?igsh=MXVydGF4aHMwc3N3ZA==',
    bgStyle: 'linear-gradient(135deg, #F58529 0%, #DD2A7B 52%, #8134AF 100%)',
  },
  {
    id: 'fb',
    nameZh: 'Facebook',
    nameEn: 'Facebook',
    descZh: 'LUMAA LIFE 官方专页',
    descEn: 'LUMAA LIFE Official Page',
    url: 'https://www.facebook.com/share/1Dte1ddjKg/',
    bgStyle: '#1877F2',
  },
  {
    id: 'xhs',
    nameZh: '小红书 XHS',
    nameEn: 'Xiaohongshu RED',
    descZh: 'IP 周边实拍种草',
    descEn: 'Behind-the-scenes & Unboxings',
    url: 'https://xhslink.com/m/3S6djVTHWs7',
    bgStyle: '#FF2442',
  },
  {
    id: 'tt',
    nameZh: 'TikTok',
    nameEn: 'TikTok',
    descZh: '@lumaa.life 开箱',
    descEn: '@lumaa.life Unboxings',
    url: 'https://www.tiktok.com/@lumaa.life?_r=1&_t=ZS-97w75Xfuvdx',
    bgStyle: '#111111',
  },
  {
    id: 'tg',
    nameZh: 'Telegram',
    nameEn: 'Telegram',
    descZh: '@LUMAALIFE 频道',
    descEn: '@LUMAALIFE Channel',
    url: 'https://t.me/LUMAALIFE',
    bgStyle: '#229ED9',
  },
  {
    id: 'wa',
    nameZh: 'WhatsApp',
    nameEn: 'WhatsApp',
    descZh: '019-868 8608 客服',
    descEn: '019-868 8608 Support',
    url: 'https://wa.me/60198688608',
    bgStyle: '#25D366',
  },
];

export const CUSTOMER_REVIEWS = [
  {
    id: 'rev1',
    stars: 5,
    score: '5.0',
    author: 'Jia Yi · Kuala Lumpur',
    quoteZh:
      '“亚克力钥匙扣拿到手超 cute！记得撕掉保护膜就会超清透，挂在书包每天看都很开心～客服打包还有发 QC video，order 到很放心 👍”',
    quoteEn:
      '"The acrylic keychain is super cute! Peel off the protective film and it’s crystal clear. Love the QC packing video from CS—super reassuring to order 👍"',
    itemZh: 'Mochi Bear 钥匙扣',
    itemEn: 'Mochi Bear Keychain',
  },
  {
    id: 'rev2',
    stars: 4,
    score: '4.0',
    author: 'Priya · Subang Jaya',
    quoteZh:
      '"Canvas tote quality is solid lah, very thick 12oz material. Can fit my 14-inch laptop & A4 file nicely. Only minus 1 star cuz pre-order waited around 12 days, but overall worth it!"',
    quoteEn:
      '"Canvas tote quality is solid lah, very thick 12oz material. Can fit my 14-inch laptop & A4 file nicely. Only minus 1 star cuz pre-order waited around 12 days, but overall worth it!"',
    itemZh: 'Canvas Tote Bag',
    itemEn: 'Canvas Tote Bag',
  },
  {
    id: 'rev3',
    stars: 3,
    score: '3.0',
    author: 'Aiman · Shah Alam',
    quoteZh:
      '"Brg okay je, kalendar meja tebal & kemas. Cuma pos lambat sikit masa peak season hari tu, nasib baik CS reply laju kat WA. Next time blh repeat lagi kalau ready stock."',
    quoteEn:
      '"Brg okay je, kalendar meja tebal & kemas. Cuma pos lambat sikit masa peak season hari tu, nasib baik CS reply laju kat WA. Next time blh repeat lagi kalau ready stock."',
    itemZh: 'Desk Calendar',
    itemEn: 'Desk Calendar',
  },
  {
    id: 'rev4',
    stars: 5,
    score: '5.0',
    author: 'Rachel · Kuching',
    quoteZh:
      '“Studio Butter 的笔记本纸质真的 ngam，用钢笔写字完全不透墨！凑满 RM50 免运寄来东马包装也很稳，没有折角 🥰”',
    quoteEn:
      '"Studio Butter notebook paper is really smooth—zero bleed with my fountain pen! Hit RM50 for free East Malaysia shipping and it arrived with zero bent corners 🥰"',
    itemZh: '180° 平摊笔记本',
    itemEn: '180° Lay-Flat Notebook',
  },
];
