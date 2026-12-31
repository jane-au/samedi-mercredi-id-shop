const listings=[
{code:'SM-025',status:'INSTALLMENT',gender:'Female',image:'female/female-sm025.jpg',level:'102',terms:'ข้อมูลจริง · เปลี่ยนอีเมลได้ · เปลี่ยนเบอร์ได้',tags:['อมยิ้มม่วงwhat you stick','เป่าโป่งดุ้กดิ้กฟ้าขยับ','ผมวอนยองโบว์ขาวfloral','เอฟเฟคแทททู','เอฟเฟคหลังพระจันทร์ครึ่งเสี้ยว'],price:'ติดผ่อน',fb:'https://www.facebook.com/share/p/1F2Ap2TGom/'},
{code:'SM-022',status:'INSTALLMENT',gender:'Female',image:'female/female-sm022.jpg',level:'8',terms:'ข้อมูลว่าง · เปลี่ยนอีเมลได้ · เปลี่ยนเบอร์ได้',tags:['หน้าบิ้วตี้ดำ','หน้างอแง','เท้าขาว','ตัวเล็กผ่อนชิว'],price:'ติดผ่อน',fb:'https://www.facebook.com/share/p/16Pm3wk68ib/?mibextid=wwXIfr'},
{code:'G-169',status:'INSTALLMENT',gender:'Female',image:'female/female-g169.jpg',level:'104',terms:'ข้อมูลจริง · เปลี่ยนอีเมลได้ · เปลี่ยนเบอร์ได้',tags:['เปิดแมสดำ','ดุ้กดิ้กชมพูขยับ','พอนเดอริงออริ','ผมบลอนด์super rookie idol','เชิ้ตดำ','หมารันก้า'],price:'ติดผ่อน',fb:'https://www.facebook.com/share/p/1ADDRLPmM9/?mibextid=wwXIfr'},
{code:'G-015',status:'INSTALLMENT',gender:'Female',image:'female/female-g015.jpg',level:'150',terms:'ข้อมูลจริง · เปลี่ยนอีเมลได้ · เปลี่ยนเบอร์ได้',tags:['เปิดแมสออริ','เชิ้ตดำ','เชิ้ตน้ำเงิน','เกงยีนส์ดำfaded','Sanrio ฉ่ำๆ','อิโมจิพีชบัคถาวร'],price:'ติดผ่อน',fb:'https://www.facebook.com/share/p/1Doquk5Uv4/?mibextid=wwXIfr'},
{code:'SM-061',status:'INSTALLMENT',gender:'Female',image:'female/female-sm061.jpg',level:'154',terms:'ข้อมูลจริง · เปลี่ยนอีเมลได้ · เปลี่ยนเบอร์ได้',tags:['อมยิ้มเปิดแมสชมพู','เปิดแมสดำ','หลาบชมพูตาฟ้า','ผมดำหูฟังขาวแบบเก่า','เชิ้ตดำ','emoji พีชถาวร'],price:'ติดผ่อน',fb:'https://www.facebook.com/share/p/19oMFQijZA/'},
{code:'SM-009',status:'INSTALLMENT',gender:'Female',image:'female/female-sm009.jpg',level:'102',terms:'ข้อมูลมั่ว · เปลี่ยนอีเมลได้ · เปลี่ยนเบอร์ได้',tags:['ROG Set','อมยิ้มตาแมสม่วง','เปิดแมสออริ','เป่าโป่งตาชิลขยับใหม่','หน้าอมยิ้มชิลฟ้าขยับ','ผมดำหมวยsilver bullet hunter couple','ผมทองหูฟังดำ','ตู้ทองแขนกุดฟ้าไทด์','ตู้ทองบ๋อยแดง','นาฬิกาsmart work out watch for girl'],price:'ติดผ่อน',deposit:'วางดาวน์เพียง ฿3,000 รับไอดีได้ทันที',fb:'https://www.facebook.com/share/p/1CU6TTKga1/'},
{code:'G-136',status:'AVAILABLE',gender:'Female',image:'female/female-g136.jpg',level:'136',terms:'ข้อมูลจริง · เปลี่ยนอีเมลได้ · เปลี่ยนเบอร์ได้',tags:['อมยิ้มชมพู','เปิดแมสออริ','ผมทองหูฟังดำjapanese','ผมไลฟ์เหลืองออริ','เชิ้ตดำ','เสื้อดำwalk in the rain','กำไลข้อมือsmiley rainbow','เอฟเฟคunder the sea'],price:'10,000',deposit:'เน้นสด',fb:'https://www.facebook.com/share/p/1EMMc1Tem6/'},
{code:'SM-092',status:'INSTALLMENT',gender:'Male',image:'male/male-sm092.jpg',level:'5',terms:'ข้อมูลว่าง · เปลี่ยนอีเมลได้ · เปลี่ยนเบอร์ได้',tags:['หน้าno need to talk หล่อ!!','ไอดีเล็กของหล่อ'],price:'ติดผ่อน',fb:'https://www.facebook.com/share/p/1CXHdYQTs9/?mibextid=wwXIfr'},
{code:'G-083',status:'INSTALLMENT',gender:'Male',image:'male/male-g083.jpg',level:'103',terms:'ข้อมูลว่าง · เปลี่ยนอีเมลได้ · เปลี่ยนเบอร์ได้',tags:['หน้าบราวน์นี่','ดุ้กดิ้กกาแลตซี่ขยับ','เสื้อดำoriginal','เป๋าfenni'],price:'ติดผ่อน',fb:'https://www.facebook.com/share/p/1NQuiCdfcz/'},
{code:'G-074',status:'INSTALLMENT',gender:'Male',image:'male/male-g074.jpg',level:'101',terms:'ข้อมูลจริง · เปลี่ยนอีเมลได้ · เปลี่ยนเบอร์ได้',tags:['อมยิ้มดำขยับใหม่','อมยิ้มชิลฟ้าขยับฮิต','ชุด AMD','เกีตาร์แมวเมฆcotton cloud cat','เอฟเฟคกระดิ่งคริสมาส','นาฬิกา smart work'],price:'ติดผ่อน',fb:'https://www.facebook.com/share/p/1dVwDSoACN/?mibextid=wwXIfr'},
{code:'SM-090',status:'INSTALLMENT',gender:'Male',image:'male/male-sm090.jpg',level:'99',terms:'ข้อมูลจริง · เปลี่ยนอีเมลได้ · เปลี่ยนเบอร์ได้',tags:['หน้าอมยิ้มไลท์ยูออริขยับ','เชิ้ตขาวlight outing','เสื้อยืดred retro','เกงยีนส์ขายาวเฟดดำ'],price:'ติดผ่อน',fb:'https://www.facebook.com/share/1FCZiZ9ngJ/?mibextid=wwXIfr'},
{code:'G-083',status:'AVAILABLE',gender:'Female',image:'female/female-g083.jpg',level:'102',terms:'ข้อมูลว่าง · เปลี่ยนอีเมลได้ · เปลี่ยนเบอร์ได้',tags:['หน้า side eye with star','ผมตู้ทองบลอนด์มัดสูง faded','ผมดำ cozy bakery','เกงดำขาม้า wild deep'],price:'2,500',deposit:'เน้นสด (หาคนมาปิดสดได้)',fb:'https://www.facebook.com/share/p/1BkWJWGzWD/'},
{code:'SM-067',status:'AVAILABLE',gender:'Male',image:'male/male-sm067.jpg',level:'99',terms:'ข้อมูลมั่ว · เปลี่ยนอีเมลได้ · เปลี่ยนเบอร์ได้',tags:['ดุ้กดิ้กตาดำปิดตาดำขยับ','ผมหมวกดำหูฟังดำ','ผมถักเดดร็อค','เชิ้ต neat look dandy boy','เกงดำเฟด','ผ้าใบขาว denim at daytime','effect ชื่อหัวใจ'],price:'3,000',paymentStatus:'ผ่อนได้',deposit:'จ่าย 500 รับไอดี',fb:'https://www.facebook.com/share/1CpUDy8D3g/?mibextid=wwXIfr'},
{code:'G-091',status:'AVAILABLE',gender:'Female',image:'female/female-g091.jpg',level:'102',terms:'ข้อมูลว่าง · เปลี่ยนอีเมลได้ · เปลี่ยนเบอร์ได้',tags:['หน้าอมยิ้มพาสเทล so candy face','หน้า surprised in love face','หน้าอมยิ้ม Berry Milkshake','ผมดำคาดแว่น classic tie dye','ชุดตู้ฟ้า cozy bakery','โปรงเบจ,ฟ้า cozy bakery','บูทขาว classic tie dye'],price:'3,300',paymentStatus:'ผ่อนไม่ได้',deposit:'เน้นสด (หาคนมาปิดสดได้)',fb:'https://www.facebook.com/share/p/1EUb5P6Y3E/?mibextid=wwXIfr'},
{code:'SM-021',status:'AVAILABLE',gender:'Male',image:'male/male-sm021.jpg',level:'75',terms:'ข้อมูลจริง · เปลี่ยนอีเมลได้ · เปลี่ยนเบอร์ได้',tags:['ไอดีบัคมอล'],price:'5,000',paymentStatus:'ผ่อนได้',deposit:'จ่าย 600 รับไอดี',fb:'https://www.facebook.com/share/p/156FVq6ehF4/'}];
const grid=document.querySelector('#id-grid');
const installmentGrid=document.querySelector('#installment-grid');
const gamePage=document.querySelector('#game');
const installmentPage=document.querySelector('#installment');
function renderCards(target,products){target.innerHTML=products.map((p,i)=>`<article class="id-card" style="--delay:${i*45}ms"><a class="id-photo" href="${p.fb}" target="_blank" rel="noopener"><img src="assets/images/${p.image}" alt="Audition ${p.gender} ID ${p.code}" loading="lazy"><span class="id-glow"></span><span class="gender-tag ${p.gender.toLowerCase()}">${p.gender==='Female'?'♀ FEMALE':'♂ MALE'}</span><span class="level-tag">LV. ${p.level}</span><span class="sale-status ${p.status.toLowerCase()}">${p.status==='AVAILABLE'?'พร้อมขาย':'ติดผ่อน'}</span><span class="view-overlay">เปิดโพสต์สินค้า ↗</span></a><div class="id-content"><div class="id-title"><div><span class="listing-label">AUDITION ID</span><h3>${p.code}</h3></div><span class="price">฿${p.price}</span></div>${p.paymentStatus?`<p class="deposit">สถานะผ่อน: ${p.paymentStatus}</p>`:""}${p.deposit?`<p class="deposit">${p.deposit}</p>`:""}<div class="terms">✓ ${p.terms.split(' · ').join('<br>✓ ')}</div><div class="tags">${p.tags.map(t=>`<span>#${t}</span>`).join('')}</div><a class="card-link" href="${p.fb}" target="_blank" rel="noopener">ดูรายละเอียดและสอบถาม <b>↗</b></a></div></article>`).join('')}
function render(filter='all'){renderCards(grid,listings.filter(p=>p.status==='AVAILABLE'&&(filter==='all'||p.gender===filter)))}
function renderInstallments(){renderCards(installmentGrid,listings.filter(p=>p.status==='INSTALLMENT'))}
function showGamePage(view,scroll=true){const installment=view==='installment';gamePage.hidden=installment;installmentPage.hidden=!installment;history.replaceState(null,'',installment?'#installment':'#game');if(scroll)(installment?installmentPage:gamePage).scrollIntoView({behavior:'smooth',block:'start'})}
render();renderInstallments();
document.querySelectorAll('.filter').forEach(b=>b.addEventListener('click',()=>{document.querySelector('.filter.selected')?.classList.remove('selected');b.classList.add('selected');render(b.dataset.filter)}));
document.querySelectorAll('[data-game-view]').forEach(b=>b.addEventListener('click',()=>showGamePage(b.dataset.gameView)));
if(location.hash==='#installment')showGamePage('installment',false);
document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>{if(a.getAttribute('href')==='#game')showGamePage('available',false);else if(!installmentPage.hidden)showGamePage('available',false)}));const images={female:['ชมพู','#f04ec8','ออร่า','#34d8ff'],male:['น้ำเงิน','#4e7dff','ม่วง','#b267ff']};document.querySelectorAll('.gallery-next').forEach((btn,i)=>{let n=1;btn.addEventListener('click',()=>{n++;const box=btn.closest('.fashion-image'),count=box.querySelector('.image-count');count.textContent=`${String((n-1)%3+1).padStart(2,'0')} / ${count.textContent.split('/')[1].trim()}`;box.style.setProperty('--gallery-hue',`${(n*56)%360}deg`);box.querySelector('.avatar-symbol').style.transform=`translateY(-3px) rotate(${n%2?'-5deg':'5deg'}) scale(${n%2?1.08:1})`})});
document.querySelectorAll('.price-toggle').forEach(b=>b.addEventListener('click',()=>{const s=b.closest('.event-bottom').querySelector('.sample-price');const shown=s.dataset.shown==='yes';s.dataset.shown=shown?'no':'yes';s.textContent=shown?'ซ่อนราคา · ยังไม่ระบุ':'ราคาไม่ได้ตั้งค่า';b.textContent=shown?'แสดงราคา':'ซ่อนราคา'}));
const menu=document.querySelector('.menu');menu.addEventListener('click',()=>document.querySelector('.topbar').classList.toggle('nav-open'));document.querySelectorAll('nav a').forEach(a=>a.addEventListener('click',()=>document.querySelector('.topbar').classList.remove('nav-open')));

// Promotion catalog: add entries and product objects here without changing the page structure.
const SHOP_MESSENGER = 'https://m.me/janekungkub';
const PROMOTIONS = [
{
  id: 'topup-16-12-69', name: 'TOP UP Promotion : ส่งท้ายเดือนธันวาคม!!', status: 'NEW',
  description: 'ไอเทมของโปรโมชั่นนี้', startDate: null, endDate: null,
  banner: 'assets/images/promotions/16-12-69-topup-promotion.jpg',
  products: [
    { id: 'topup-item-01', name: 'ชุดที่ 1', price: 560, monthlyPrice: 15, image: 'assets/images/promotions/16-12-69-topup-item-01.png', details: '', facebookUrl: '', message: 'สนใจ TOP UP Promotion — ชุดที่ 1' },
    { id: 'topup-item-02', name: 'ชุดที่ 2', price: 670, monthlyPrice: 15, image: 'assets/images/promotions/16-12-69-topup-item-02.png', details: '', facebookUrl: '', message: 'สนใจ TOP UP Promotion — ชุดที่ 2' },
    { id: 'topup-item-03', name: 'ชุดที่ 3', price: 300, monthlyPrice: 10, image: 'assets/images/promotions/16-12-69-topup-item-03.png', details: '', facebookUrl: '', message: 'สนใจ TOP UP Promotion — ชุดที่ 3' }
  ]
},
{
  id: 'star-draw-16-12-69', name: 'โปรโมชั่นสอยดาวมหาสนุก ส่งท้ายเดือนธันวาคม!!', status: 'NEW',
  description: 'ไอเทมจากโปรโมชั่นสอยดาวมหาสนุก', startDate: null, endDate: null,
  banner: 'assets/images/promotions/16-12-69-สอยดาว-promotion.jpg',
  products: [
    { id: 'star-item-01', name: 'Ginger Cookie House DJ Booth', price: 400, image: 'assets/images/promotions/16-12-69-สอยดาว-item-01.png', details: '', facebookUrl: '', message: 'สนใจโปรโมชั่นสอยดาวมหาสนุก — Ginger Cookie House DJ Booth' },
    { id: 'star-item-02', name: 'Meow Pink Party Style / Youth Street Artist Couple', price: 100, image: 'assets/images/promotions/16-12-69-สอยดาว-item-02.png', details: '', facebookUrl: '', message: 'สนใจโปรโมชั่นสอยดาวมหาสนุก — Meow Pink Party Style / Youth Street Artist Couple' },
    { id: 'star-item-03', name: 'Pressure Therapy Idol Style / Denim Crack Black Core Style', price: 70, image: 'assets/images/promotions/16-12-69-สอยดาว-item-03.png', details: '', facebookUrl: '', message: 'สนใจโปรโมชั่นสอยดาวมหาสนุก — Pressure Therapy Idol Style / Denim Crack Black Core Style' },
    { id: 'star-item-04', name: 'Cuteness Smart Boy Style / Nerdy Fancy Dress', price: 25, image: 'assets/images/promotions/16-12-69-สอยดาว-item-04.png', details: '', facebookUrl: '', message: 'สนใจโปรโมชั่นสอยดาวมหาสนุก — Cuteness Smart Boy Style / Nerdy Fancy Dress' },
    { id: 'star-item-05', name: 'Dark Clouds Date Style / Manly Leopard Girl Style', price: 20, image: 'assets/images/promotions/16-12-69-สอยดาว-item-05.png', details: '', facebookUrl: '', message: 'สนใจโปรโมชั่นสอยดาวมหาสนุก — Dark Clouds Date Style / Manly Leopard Girl Style' }
  ]
}];const promotionList = document.querySelector('#promotion-list');
const promotionDetail = document.querySelector('#promotion-detail');
const imageViewer = document.querySelector('#image-viewer');
const formatDate = value => value ? new Intl.DateTimeFormat('th-TH',{day:'numeric',month:'short',year:'numeric'}).format(new Date(value)) : '';
function renderPromotionCards(){
  promotionList.innerHTML = PROMOTIONS.map(p => `
    <article class="promotion-card">
      <button class="promotion-cover" type="button" data-open-promotion="${p.id}" aria-label="ดูโปรโมชั่น ${p.name}">
        <img src="${p.banner}" alt="${p.name} — ภาพปกโปรโมชั่น" loading="lazy">
        <span class="promotion-shade"></span><span class="status ${p.status.toLowerCase()}">${p.status}</span>
        <span class="promotion-cover-title">${p.name}<small>${p.products.length} ITEMS · AUDITION PC</small></span>
      </button>
      <div class="promotion-summary"><div><h3>${p.name}</h3><p>${p.description}</p><small>${p.startDate || p.endDate ? `${p.startDate ? `เริ่ม ${formatDate(p.startDate)}` : ''}${p.startDate && p.endDate ? ' · ' : ''}${p.endDate ? `สิ้นสุด ${formatDate(p.endDate)}` : ''}` : 'สอบถามช่วงโปรโมชั่นกับร้าน'}</small></div><button class="button primary promotion-open" type="button" data-open-promotion="${p.id}">ดูไอเทมทั้งหมด <span>↗</span></button></div>
    </article>`).join('');
  promotionList.querySelectorAll('[data-open-promotion]').forEach(button => button.addEventListener('click',()=>openPromotion(button.dataset.openPromotion)));
}
function renderPromotionPrice(product){
  const format=value=>Number(value).toLocaleString('th-TH');
  if(product.monthlyPrice!==undefined)return `<div class="promotion-prices"><div class="promotion-price-line permanent"><span>ถาวร</span><strong>฿${format(product.price)}</strong></div><div class="promotion-price-line monthly"><span>รายเดือน</span><strong>฿${format(product.monthlyPrice)}</strong></div></div>`;
  return `<div class="promotion-prices single"><strong>฿${format(product.price)}</strong></div>`;
}function openPromotion(id){
  const p=PROMOTIONS.find(item=>item.id===id); if(!p)return;
  promotionDetail.innerHTML=`<div class="promotion-detail-head"><div><button type="button" class="back-promotions">← กลับไปโปรโมชั่น</button><div class="eyebrow">${p.status} · ${p.products.length} ITEMS</div><h3>${p.name}</h3><p>${p.description}</p></div><span class="promotion-dates">${p.startDate?`เริ่ม ${formatDate(p.startDate)}`:''}${p.startDate&&p.endDate?' · ':''}${p.endDate?`สิ้นสุด ${formatDate(p.endDate)}`:''}</span></div><div class="promotion-products">${p.products.map(product=>`<article class="promotion-product"><button class="product-image-button" type="button" data-zoom="${product.image}" data-zoom-alt="${product.name}" aria-label="ขยายภาพ ${product.name}"><img src="${product.image}" alt="${product.name}" loading="lazy"><span>ขยายภาพ ⤢</span></button><div class="promotion-product-info"><span class="type-tag blue">PROMOTION ITEM</span><h4>${product.name}</h4>${product.details?`<p>${product.details}</p>`:''}<div class="promotion-product-bottom">${renderPromotionPrice(product)}<a class="button primary" href="${product.facebookUrl || `${SHOP_MESSENGER}?ref=${encodeURIComponent(product.message || product.id)}`}" target="_blank" rel="noopener">สอบถาม / สั่งซื้อ ↗</a></div></div></article>`).join('')}</div>`;
  promotionDetail.hidden=false; promotionList.hidden=true; promotionDetail.scrollIntoView({behavior:'smooth',block:'start'});
  promotionDetail.querySelector('.back-promotions').addEventListener('click',()=>{promotionDetail.hidden=true;promotionList.hidden=false;document.querySelector('#fashion').scrollIntoView({behavior:'smooth',block:'start'})});
  promotionDetail.querySelectorAll('[data-zoom]').forEach(button=>button.addEventListener('click',()=>showImage(button.dataset.zoom,button.dataset.zoomAlt)));
}
function showImage(src,alt){const image=imageViewer.querySelector('img');image.src=src;image.alt=alt;imageViewer.querySelector('p').textContent=alt;if(imageViewer.showModal)imageViewer.showModal();else imageViewer.setAttribute('open','')}
imageViewer.querySelector('.viewer-close').addEventListener('click',()=>imageViewer.close?imageViewer.close():imageViewer.removeAttribute('open'));
imageViewer.addEventListener('click',event=>{if(event.target===imageViewer)imageViewer.close()});
renderPromotionCards();
