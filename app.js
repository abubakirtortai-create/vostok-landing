(function(){
  const C=window.CFG, D=document.documentElement, $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const q=new URLSearchParams(location.search), cart={};
  const br=(C.branches||{})[q.get('b')]; let city=br?br.city:null, cat='all';
  const money=n=>String(n).replace(/\B(?=(\d{3})+$)/g,'\u00a0')+'\u00a0₸';
  const NAME='Vostok Shop';
  const T={
    kk:{hi:'Сәлеметсіз бе! Vostok Shop-тан тапсырыс бергім келеді:',pcs:'дана',sum:'Сомасы',city:'Қала',pay:'Төлем: Kaspi',ask:'бағасын сұрау',clar:'бағасы нақтыланады',post:'пошта',other:'Басқа қала',
        empty:'Әзірге бос. Тауардың астындағы «+» белгісін басыңыз.',pick:'Тауар таңдаңыз',ask1:'Сәлеметсіз бе! Витамин таңдауға көмектесіңізші. Маған керегі: ',map:'2ГИС',less:'Азайту',more:'Қосу'},
    ru:{hi:'Здравствуйте! Хочу заказать в Vostok Shop:',pcs:'шт.',sum:'Сумма',city:'Город',pay:'Оплата: Kaspi',ask:'узнать цену',clar:'цену уточним',post:'почта',other:'Другой город',
        empty:'Пока пусто. Нажмите «+» под товаром.',pick:'Выберите товар',ask1:'Здравствуйте! Помогите выбрать витамины. Мне нужно: ',map:'2ГИС',less:'Меньше',more:'Больше'}};
  const L=()=>D.dataset.l, t=k=>T[L()][k];

  /* метки рекламы попадают в конец сообщения WhatsApp */
  const ref=['utm_source','utm_campaign','utm_content'].map(k=>q.get(k)).filter(Boolean).map(s=>s.slice(0,60)).join(' / ');
  const wa=m=>`https://wa.me/${br&&(!city||city==='other'||city===br.city||!br.city)?br.wa:C.wa[city||'astana']}?text=${encodeURIComponent(m+(ref?`\n\nref: ${ref}`:''))}`;

  const px=(e,p)=>{if(window.fbq)window.fbq('track',e,p)};
  if(C.pixelId){
    !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
    window.fbq('init',C.pixelId);px('PageView');px('ViewContent',{content_name:NAME});
  }

  const picked=()=>C.products.filter(p=>cart[p.id]);
  function calc(){
    const it=picked(), goods=it.reduce((s,p)=>s+(p.price||0)*cart[p.id],0), post=city==='other'&&it.length?C.post:0;
    return {it,goods,post,open:it.some(p=>p.price===null)};
  }
  function sumText(c){
    if(!c.it.length)return money(0);
    const n=c.goods+c.post;
    return c.open?(c.goods?money(n)+' + '+t('clar'):t('clar')):money(n);
  }
  function message(){
    const c=calc(); if(!c.it.length)return t('ask1');
    return [t('hi'),
      ...c.it.map((p,i)=>`${i+1}. ${p[L()][0]}, ${cart[p.id]} ${t('pcs')}${p.price===null?` (${t('ask')})`:''}`),
      `${t('sum')}: ${sumText(c)}${c.post?` (${t('post')} ${money(c.post)})`:''}`,
      ...(city?[`${t('city')}: ${{astana:'Астана',almaty:'Алматы',other:t('other')}[city]}`]:[]),
      t('pay')].join('\n');
  }
  function shop(){
    const first=q.get('p');
    $('#shop').innerHTML=`<div class="grid">${C.products.slice().sort((x,y)=>(y.id===first)-(x.id===first)).map(p=>`<article class="card cut" data-id="${p.id}">
        <img src="img/${p.img}.webp" alt="${p[L()][0]}" loading="lazy" width="400" height="400">
        <div class="cb"><h3>${p[L()][0]}</h3><p>${p[L()][1]}</p><strong class="${p.price===null?'ask':''}">${p.price===null?t('ask'):money(p.price)}</strong>
        <div class="qty"><button type="button" data-d="-1" aria-label="${t('less')}: ${p[L()][0]}">−</button><output>0</output><button type="button" data-d="1" aria-label="${t('more')}: ${p[L()][0]}">+</button></div></div></article>`).join('')}</div>`;
    $('#chips').innerHTML=C.cats.map(c=>`<button type="button" data-chip="${c.id}">${c[L()]}</button>`).join('');
    $('#shops').innerHTML=C.stores.map(s=>`<li><a ${s.u?`href="${s.u}" target="_blank" rel="noopener"`:''}><b>${s[L()]}</b><span>${s.h||''}</span>${s.u?`<u>${t('map')}</u>`:''}</a></li>`).join('');
  }
  function render(){
    const c=calc();
    $$('.card').forEach(e=>{const n=cart[e.dataset.id]||0;e.classList.toggle('on',n>0);e.querySelector('output').textContent=n});
    const ul=$('#lines'); ul.innerHTML=c.it.length?c.it.map(p=>`<li><span>${p[L()][0]} × ${cart[p.id]}</span><span>${p.price===null?t('ask'):money(p.price*cart[p.id])}</span></li>`).join('')+(c.post?`<li><span>${t('post')}</span><span>${money(c.post)}</span></li>`:''):`<li><span>${t('empty')}</span></li>`;
    $('#sum').textContent=sumText(c); $('#sum').classList.toggle('long',c.open);
    const n=c.it.reduce((s,p)=>s+cart[p.id],0);
    $('#bartext').innerHTML=n?`${n} ${t('pcs')}<b>${c.goods?money(c.goods+c.post)+(c.open?' +':''):t('clar')}</b>`:t('pick');
    $$('[data-order]').forEach(a=>a.href=wa(message()));
    $$('[data-ask]').forEach(a=>a.href=wa(t('ask1')));
    $$('[data-chip]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.chip===cat));
    $$('.card').forEach(e=>e.hidden=cat!=='all'&&C.products.find(p=>p.id===e.dataset.id).cat!==cat);
    $$('[data-city]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.city===city));
  }
  /* товар из рекламы (?p=) показываем и на первом экране */
  const ad=C.products.find(p=>p.id===q.get('p'));
  function hero(){
    if(!ad)return;
    $('#vshero').src=`img/${ad.img}.webp`; $('#vshero').alt=ad[L()][0];
    $('#vsprice').innerHTML=`<b>${ad.price===null?ad[L()][0]:money(ad.price)}</b><span>${ad.price===null?t('clar'):ad[L()][0]}</span>`;
  }
  const all=()=>{shop();hero();render()};

  document.addEventListener('click',e=>{
    const el=e.target.closest('[data-d],[data-chip],[data-city],#lang,[data-order],[data-ask]'); if(!el)return;
    if(el.dataset.d){
      const id=el.closest('.card').dataset.id, d=+el.dataset.d; cart[id]=Math.min(99,Math.max(0,(cart[id]||0)+d)); render();
      if(d>0){const p=C.products.find(x=>x.id===id);px('AddToCart',{content_ids:[id],content_type:'product',...(p.price?{value:p.price,currency:'KZT'}:{})})}
    }else if(el.dataset.chip){cat=el.dataset.chip;render()}
    else if(el.dataset.city){city=el.dataset.city;render()}
    else if(el.id==='lang'){D.dataset.l=D.lang=L()==='kk'?'ru':'kk';all()}
    else{const c=calc();px('Contact',{content_name:NAME,...(c.goods&&el.hasAttribute('data-order')?{value:c.goods,currency:'KZT'}:{})})}
  });
  new IntersectionObserver(([e])=>$('#bar').classList.toggle('show',!e.isIntersecting)).observe($('#hero'));

  /* ?p=mg: товар из рекламы стоит первым и уже лежит в заказе */
  if(C.products.some(p=>p.id===q.get('p')))cart[q.get('p')]=1;
  all();
})();
