// כל מסעדה שביקרנו בה. הממוצע מחושב לבד, רק מהפריטים ב-burgers.
// lat/lon קובעים איפה הפין יושב על המפה.
window.PLACES = [
  {
    id: 'chentro-hadera',
    name: 'Chentro',
    city: 'חדרה',
    lat: 32.4408, lon: 34.9312,
    date: 'דצמבר 2026',
    photo: 'chentro.jpg',
    photoAlt: 'המבורגר עם אסאדו מפורק וגבינה נמסה, ולידו צ\'יפס',
    address: 'צה"ל 35, מתחם מיקס, חדרה',
    phone: '077-9059000',
    kosher: 'לא כשר',
    burgers: [
      { name: 'בלאק בורגר', score: 4, price: 79, text: 'קציצת בקר 150 גרם, 100 גרם אסאדו מפורק וגבינת גאודה נמסה, עם איולי צ\'יפוטלה.' },
      { name: 'שיקגו בורגר', score: 3.5, price: 79, text: '200 גרם בקר בלחמניית קראסט שום, עם צ\'דר, בצל קריספי ואיולי כמהין.' }
    ],
    sides: [
      { name: 'סוכריות עראייס', score: 5, price: 49 },
      { name: 'טבעות בצל טמפורה', score: 4.5, price: 19 },
      { name: 'קרפצ\'יו עגל', score: 4, price: 63 },
      { name: 'צ\'יפס', score: 4 }
    ],
    videos: {
      YouTube: 'https://youtu.be/roHMRsqFqqY',
      Instagram: 'https://www.instagram.com/karniburgerim/reel/DhlUouPimtv/',
      TikTok: 'https://www.tiktok.com/@karniburgerim/video/7725169458272111893',
      Facebook: 'https://www.facebook.com/reel/1851281535986736/'
    }
  }
];
