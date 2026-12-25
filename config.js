/* Всё, что меняется: номера, цены, пиксель. price:null = «узнать цену». */
window.CFG = {
  wa: { astana:'77007722389', almaty:'77478403086', other:'77007722389' },
  post: 1500,
  pixelId: '1729309545477276',              // ID Meta Pixel. Пусто = пиксель не грузится
  /* ?b=… в ссылке рекламы: заявка уходит на номер этого филиала */
  branches: {
    evrazia: {wa:'77713968865', city:'astana'},
    tumar:   {wa:'77002506529', city:'astana'},
    almaty:  {wa:'77478403086', city:'almaty'}
  },
  products: [
    {id:'mg', cat:'sleep',      img:'nurelum-mg', price:12000, kk:['Магний 3X','Nurelum, 60 таблетка'], ru:['Магний 3X','Nurelum, 60 таблеток']},
    {id:'d3k2', cat:'kids',    img:'d3k2-drops', price:null,  kk:['D3 + K2 тамшы','Orzax, 30 мл'], ru:['Капли D3 + K2','Orzax, 30 мл']},
    {id:'keratin', cat:'beauty', img:'keratin',    price:8100,  kk:['Keratin Formula','Nutraxin, 60 таблетка. Коллаген, биотин, мырыш'], ru:['Keratin Formula','Nutraxin, 60 таблеток. Коллаген, биотин, цинк']},
    {id:'omega', cat:'women',   img:'omega-d3',   price:17500, kk:['Омега-3 және D3K2','Shiffa Home, Aksuvital жиынтығы'], ru:['Омега-3 и D3K2','Набор Shiffa Home и Aksuvital']},
    {id:'women', cat:'women',   img:'set-bm',     price:12000, kk:['B-Complex және Women’s Multi','Swiss Bork, Nutraxin жиынтығы'], ru:['B-Complex и Women’s Multi','Набор Swiss Bork и Nutraxin']},
    {id:'bioxcin', cat:'beauty', img:'bioxcin',    price:10000, kk:['Bioxcin және Biotin','Сусабын мен Orzax биотині'], ru:['Bioxcin и Biotin','Шампунь и биотин Orzax']},
    {id:'zinc', cat:'kids',    img:'zinc',       price:null,  kk:['Мырыш шәрбаты','Swiss Bork, балаларға, 120 мл'], ru:['Сироп с цинком','Swiss Bork, детский, 120 мл']},
    {id:'imunol', cat:'kids',  img:'imunol',     price:null,  kk:['Imunol Sambucus','Orzax, бүзина шәрбаты, 150 мл'], ru:['Imunol Sambucus','Orzax, сироп с бузиной, 150 мл']}
  ],
  cats: [
    {id:'all', kk:'Барлығы', ru:'Все'},
    {id:'women', kk:'Әйелдерге', ru:'Для женщин'},
    {id:'beauty', kk:'Сұлулық', ru:'Красота'},
    {id:'kids', kk:'Балаларға', ru:'Детям'},
    {id:'sleep', kk:'Тыныш кеш', ru:'Спокойный вечер'}
  ],
  stores: [
    {kk:'Астана, Қонаев к-сі, 12', ru:'Астана, ул. Кунаева, 12', h:'10:00–20:00', u:'https://2gis.kz/astana/firm/70000001046190925'},
    {kk:'Астана, Петров к-сі, 24, «Евразия-1», 062-бутик', ru:'Астана, ул. Петрова, 24, «Евразия-1», бутик 062', h:'10:00–19:30', u:'https://2gis.kz/astana/firm/70000001091222331'},
    {kk:'Астана, Сығанақ к-сі, 1Б, «Тұмар», 2-қабат', ru:'Астана, ул. Сыганак, 1Б, «Тумар», 2 этаж', h:'10:00–19:30', u:'https://2gis.kz/astana/firm/70000001035280873'},
    {kk:'Алматы, Жібек жолы даңғылы, 125', ru:'Алматы, пр. Жибек Жолы, 125', h:'11:00–21:00', u:'https://2gis.kz/almaty/firm/70000001064864988'}
  ]
};
