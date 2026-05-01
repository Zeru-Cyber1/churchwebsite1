// ─── DATA ───
const members = [
  {name:"zerubr rocho mengo",team:"Discipleship Team",motto:'"vamos"',age:33,gender:"Female",joined:"4/30/2026",initials:"ZR",photo:null},
  {name:"Zerubabel Titos Bantore",team:"Hospitality Team",motto:'"yup"',age:21,gender:"Male",joined:"4/30/2026",initials:"ZT",photo:null}
];
const galleryItems = [];
const mediaItems = [];
let mediaFileData = null;
let cartItems = [];
let currentMediaTab = 'all';
let currentGalleryFilter = 'all';
let currentShopFilter = 'all';

const shopProducts = [
  {id:1,name:"DKH Church T-Shirt",desc:"100% cotton, available in all sizes. Wear your faith.",price:25,emoji:"👕",cat:"clothing",inStock:true},
  {id:2,name:"Faith Hoodie",desc:"Warm fleece hoodie with embroidered church logo.",price:45,emoji:"🧥",cat:"clothing",inStock:true},
  {id:3,name:"Study Bible (NIV)",desc:"Premium NIV Study Bible with commentary and concordance.",price:38,emoji:"📖",cat:"books",inStock:true},
  {id:4,name:"Devotional Journal",desc:"365-day guided devotional journal for daily reflection.",price:18,emoji:"📔",cat:"books",inStock:true},
  {id:5,name:"Church Mug",desc:"Ceramic mug with 'Growing Together in Faith & Love'.",price:12,emoji:"☕",cat:"accessories",inStock:true},
  {id:6,name:"Cross Bracelet",desc:"Handcrafted wooden cross bracelet. Elegant &amp; meaningful.",price:10,emoji:"📿",cat:"accessories",inStock:true},
  {id:7,name:"Worship Album Vol. 1",desc:"Our congregation's first live worship recording — 12 tracks.",price:15,emoji:"💿",cat:"music",inStock:true},
  {id:8,name:"Praise CD Collection",desc:"3-disc set of our best Sunday worship sessions.",price:22,emoji:"🎵",cat:"music",inStock:false},
];

const seedEvents = [
  {name:"Sunday Revival Service",date:"2026-05-03",time:"9:00 AM",loc:"Main Sanctuary",desc:"A powerful Sunday morning revival. All are welcome.",cat:"worship"},
  {name:"Youth Bible Camp",date:"2026-05-10",time:"8:00 AM",loc:"Youth Hall",desc:"Weekend camp for teens — worship, games, and the Word.",cat:"youth"},
  {name:"Community Outreach Day",date:"2026-05-17",time:"10:00 AM",loc:"City Park",desc:"Join us as we serve the local community with food and prayer.",cat:"outreach"},
  {name:"Night of Prayer",date:"2026-05-24",time:"7:00 PM",loc:"Prayer Room",desc:"An evening dedicated to intercession and worship.",cat:"prayer"},
  {name:"Annual Thanksgiving Gala",date:"2026-06-07",time:"6:00 PM",loc:"Main Hall",desc:"Celebrate God's goodness together with dinner and worship.",cat:"special"},
];
let customEvents = [];

// ─── NAVIGATION ───
function showSection(id){
  document.querySelectorAll('.section').forEach(s=>s.classList.remove('active'));
  document.querySelectorAll('.nav-center a').forEach(a=>a.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  const navEl = document.getElementById('nav-'+id);
  if(navEl) navEl.classList.add('active');
  if(id==='members') renderMembers();
  if(id==='media') renderMedia();
  if(id==='gallery') renderGallery();
  if(id==='events') renderEvents();
  if(id==='shop') renderShop();
}

// ─── MEMBERS ───
function getInitials(n){return n.trim().split(/\s+/).slice(0,2).map(w=>w[0].toUpperCase()).join('');}
function renderMembers(){
  const grid=document.getElementById('members-grid');
  const cnt=document.getElementById('member-count');
  const stat=document.getElementById('member-stat');
  grid.innerHTML='';
  cnt.innerHTML='<strong>'+members.length+'</strong> member'+(members.length!==1?'s':'')+' registered';
  if(stat) stat.textContent=members.length;
  members.forEach(m=>{
    const c=document.createElement('div');c.className='member-card';
    const av=m.photo?'<img src="'+m.photo+'" alt="'+m.name+'" />':m.initials;
    c.innerHTML='<div class="member-avatar">'+av+'</div>'+
      '<div class="member-name">'+m.name+'</div>'+
      '<div class="member-team">'+m.team+'</div>'+
      (m.motto?'<div class="member-motto">'+m.motto+'</div>':'')+
      '<div class="member-meta">'+m.age+' years &bull; '+m.gender+'<br/>Joined '+m.joined+'</div>';
    grid.appendChild(c);
  });
}

function previewPhoto(input){
  if(input.files&&input.files[0]){
    const r=new FileReader();
    r.onload=e=>{
      const p=document.getElementById('photo-preview');
      p.innerHTML='<img src="'+e.target.result+'" />';
      p._data=e.target.result;
    };r.readAsDataURL(input.files[0]);
  }
}

function registerMember(){
  const name=document.getElementById('reg-name').value.trim();
  const age=document.getElementById('reg-age').value;
  const gender=document.getElementById('reg-gender').value;
  const team=document.getElementById('reg-team').value;
  const motto=document.getElementById('reg-motto').value.trim();
  const prev=document.getElementById('photo-preview');
  const photo=prev._data||null;
  if(!name||!age||!gender||!team){alert('Please fill in name, age, gender, and team.');return;}
  const today=new Date();
  const joined=(today.getMonth()+1)+'/'+today.getDate()+'/'+today.getFullYear();
  members.push({name,team,motto:motto?'"'+motto+'"':'',age:parseInt(age),gender,joined,initials:getInitials(name),photo});
  ['reg-name','reg-age','reg-motto'].forEach(id=>{document.getElementById(id).value='';});
  document.getElementById('reg-gender').value='';
  document.getElementById('reg-team').value='';
  document.getElementById('photo-preview').innerHTML='📷';
  document.getElementById('photo-preview')._data=null;
  const b=document.getElementById('success-banner');b.style.display='block';
  setTimeout(()=>b.style.display='none',4000);
}

// ─── GALLERY ───
function filterGallery(cat,btn){
  currentGalleryFilter=cat;
  document.querySelectorAll('.gf-btn').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderGallery();
}
function uploadGallery(input){
  const tag=document.getElementById('gallery-tag-sel').value;
  Array.from(input.files).forEach(file=>{
    const r=new FileReader();
    r.onload=e=>{galleryItems.push({src:e.target.result,tag,name:file.name});renderGallery();};
    r.readAsDataURL(file);
  });
  input.value='';
}
function removeGallery(i){galleryItems.splice(i,1);renderGallery();}
function renderGallery(){
  const grid=document.getElementById('gallery-grid');
  const empty=document.getElementById('gallery-empty');
  const filtered=currentGalleryFilter==='all'?galleryItems:galleryItems.filter(g=>g.tag===currentGalleryFilter);
  grid.innerHTML='';
  empty.style.display=filtered.length?'none':'block';
  filtered.forEach((g,i)=>{
    const realIdx=galleryItems.indexOf(g);
    const d=document.createElement('div');d.className='gallery-item';
    d.innerHTML='<img src="'+g.src+'" alt="'+g.name+'" />'+
      '<span class="g-tag">'+g.tag+'</span>'+
      '<button class="g-remove" onclick="removeGallery('+realIdx+')">✕</button>';
    grid.appendChild(d);
  });
}

// ─── EVENTS ───
function addEvent(){
  const name=document.getElementById('ev-name').value.trim();
  const date=document.getElementById('ev-date').value;
  const time=document.getElementById('ev-time').value.trim();
  const loc=document.getElementById('ev-loc').value.trim();
  const desc=document.getElementById('ev-desc').value.trim();
  const cat=document.getElementById('ev-cat').value;
  if(!name||!date){alert('Event name and date are required.');return;}
  customEvents.push({name,date,time,loc,desc,cat});
  ['ev-name','ev-date','ev-time','ev-loc','ev-desc'].forEach(id=>{document.getElementById(id).value='';});
  renderEvents();
}
function rsvp(name){alert('RSVP confirmed for "'+name+'"! See you there. 🙌');}
function renderEvents(){
  const grid=document.getElementById('events-grid');grid.innerHTML='';
  const all=[...seedEvents,...customEvents].sort((a,b)=>a.date.localeCompare(b.date));
  all.forEach(ev=>{
    const d=new Date(ev.date);
    const ds=d.toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric',year:'numeric'});
    const tagClass='tag-'+ev.cat;
    const c=document.createElement('div');c.className='event-card';
    c.innerHTML='<div class="event-header">'+
      '<span class="event-date">📅 '+ds+'</span>'+
      '<span class="event-tag '+tagClass+'">'+ev.cat+'</span>'+
      '<h3>'+ev.name+'</h3>'+
      '</div>'+
      '<div class="event-body">'+
      '<p>'+(ev.desc||'Join us for this community gathering.')+'</p>'+
      '<div class="event-meta">'+
      (ev.time?'<span>🕐 '+ev.time+'</span>':'')+
      (ev.loc?'<span>📍 '+ev.loc+'</span>':'')+
      '</div>'+
      '<button class="btn-rsvp" onclick="rsvp(\''+ev.name.replace(/'/g,"\\'")+'\')">'+'RSVP Now</button>'+
      '</div>';
    grid.appendChild(c);
  });
}

// ─── MEDIA ───
function getYouTubeId(url){
  const m=url.match(/(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return m?m[1]:null;
}
function handleMediaFile(input){
  if(input.files&&input.files[0]){
    const file=input.files[0];
    const r=new FileReader();
    r.onload=e=>{
      mediaFileData={data:e.target.result,name:file.name,isAudio:file.type.startsWith('audio'),isVideo:file.type.startsWith('video')};
      const fn=document.getElementById('media-file-name');
      fn.textContent='📁 Selected: '+file.name;fn.style.display='block';
      if(mediaFileData.isAudio) document.getElementById('mt-music').checked=true;
      if(mediaFileData.isVideo) document.getElementById('mt-video').checked=true;
    };
    r.readAsDataURL(file);
  }
}
function addMedia(){
  const title=document.getElementById('media-title-in').value.trim();
  const url=document.getElementById('media-url-in').value.trim();
  const type=document.querySelector('input[name="mtype"]:checked').value;
  if(!title&&!url&&!mediaFileData){alert('Please enter a title or select a file.');return;}
  const ytId=url?getYouTubeId(url):null;
  mediaItems.unshift({title:title||(mediaFileData?mediaFileData.name:'Untitled'),url,type,ytId,fileData:mediaFileData?{...mediaFileData}:null});
  document.getElementById('media-title-in').value='';
  document.getElementById('media-url-in').value='';
  document.getElementById('media-file-in').value='';
  const fn=document.getElementById('media-file-name');fn.style.display='none';fn.textContent='';
  mediaFileData=null;
  renderMedia();
}
function removeMedia(i){mediaItems.splice(i,1);renderMedia();}
function switchMediaTab(tab,btn){
  currentMediaTab=tab;
  document.querySelectorAll('.media-tab').forEach(t=>t.classList.remove('active'));
  btn.classList.add('active');
  renderMedia();
}
function renderMedia(){
  const grid=document.getElementById('media-grid');
  const empty=document.getElementById('media-empty');
  grid.innerHTML='';
  const filtered=currentMediaTab==='all'?mediaItems:mediaItems.filter(m=>m.type===currentMediaTab);
  if(!filtered.length){empty.style.display='block';return;}
  empty.style.display='none';
  filtered.forEach((item,i)=>{
    const realIdx=mediaItems.indexOf(item);
    const c=document.createElement('div');c.className='media-card';
    let thumbHtml='';
    if(item.ytId){
      thumbHtml='<div class="media-thumb"><iframe src="https://www.youtube.com/embed/'+item.ytId+'?rel=0" allowfullscreen loading="lazy"></iframe><span class="thumb-type">'+item.type+'</span></div>';
    } else if(item.fileData&&item.fileData.isVideo){
      thumbHtml='<div class="media-thumb"><video src="'+item.fileData.data+'" controls style="width:100%;height:100%;"></video><span class="thumb-type">video</span></div>';
    } else if(item.fileData&&item.fileData.isAudio){
      thumbHtml='<div class="media-thumb"><div class="music-bg"><div class="music-note">♫</div><div class="music-lbl">'+item.title+'</div><audio src="'+item.fileData.data+'" controls style="width:80%;margin-top:8px;"></audio></div><span class="thumb-type">music</span></div>';
    } else {
      thumbHtml='<div class="media-thumb"><div class="music-bg"><div class="music-note">'+(item.type==='music'?'♫':'▶')+'</div><div class="music-lbl">'+item.title+'</div></div><span class="thumb-type">'+item.type+'</span></div>';
    }
    c.innerHTML=thumbHtml+
      '<div class="media-info">'+
      '<span class="media-badge '+(item.type==='music'?'badge-music':'badge-video')+'">'+item.type+'</span>'+
      '<div class="media-title-lbl">'+item.title+'</div>'+
      '<div class="media-footer">'+
      '<span class="media-source">'+(item.fileData?'📁 Uploaded':(item.ytId?'▶ YouTube':'🔗 Link'))+'</span>'+
      '<button class="btn-media-remove" onclick="removeMedia('+realIdx+')">Remove</button>'+
      '</div></div>';
    grid.appendChild(c);
  });
}

// ─── SHOP ───
function filterShop(cat,btn){
  currentShopFilter=cat;
  document.querySelectorAll('.shop-cat').forEach(b=>b.classList.remove('active'));
  btn.classList.add('active');
  renderShop();
}
function addToCart(id){
  const p=shopProducts.find(x=>x.id===id);if(!p||!p.inStock)return;
  const ex=cartItems.find(x=>x.id===id);
  if(ex)ex.qty++;else cartItems.push({...p,qty:1});
  document.getElementById('cart-count').textContent=cartItems.reduce((a,x)=>a+x.qty,0);
  alert('"'+p.name+'" added to cart! 🛒');
}
function showCart(){
  if(!cartItems.length){alert('Your cart is empty.');return;}
  const lines=cartItems.map(x=>x.name+' x'+x.qty+' — $'+(x.price*x.qty)).join('\n');
  const total=cartItems.reduce((a,x)=>a+x.price*x.qty,0);
  alert('🛒 Your Cart:\n\n'+lines+'\n\nTotal: $'+total+'\n\n(Checkout coming soon!)');
}
function renderShop(){
  const grid=document.getElementById('shop-grid');grid.innerHTML='';
  const filtered=currentShopFilter==='all'?shopProducts:shopProducts.filter(p=>p.cat===currentShopFilter);
  filtered.forEach(p=>{
    const c=document.createElement('div');c.className='shop-card';
    c.innerHTML='<div class="shop-img" style="font-size:3.5rem;background:linear-gradient(135deg,rgba(74,144,217,0.1),rgba(155,111,212,0.1));">'+p.emoji+'</div>'+
      '<div class="shop-info">'+
      '<div class="shop-name">'+p.name+'</div>'+
      '<div class="shop-desc">'+p.desc+'</div>'+
      '<div class="shop-row">'+
      '<div class="shop-price">$'+p.price+'</div>'+
      '<button class="btn-cart" '+(p.inStock?'onclick="addToCart('+p.id+')"':'disabled style="opacity:0.45;cursor:not-allowed;"')+'>'+
      (p.inStock?'Add to Cart':'Out of Stock')+
      '</button>'+
      '</div></div>';
    grid.appendChild(c);
  });
}

// ─── TRACK ORDER ───
const fakeOrders = {
  'DKH-2026-0042':{name:"Worship Album Vol. 1",date:"Apr 28, 2026",status:2,items:"1x Worship Album",total:"$15.00",addr:"123 Main St, City"},
  'DKH-2026-0019':{name:"DKH Church T-Shirt",date:"Apr 15, 2026",status:3,items:"2x T-Shirt (M, L)",total:"$50.00",addr:"45 Oak Ave, Town"},
  'DKH-2026-0001':{name:"Study Bible (NIV)",date:"Mar 2, 2026",status:4,items:"1x Study Bible",total:"$38.00",addr:"7 Faith Blvd"},
};
const stepLabels=[
  {label:"Order Placed",desc:"Your order was received and confirmed."},
  {label:"Payment Confirmed",desc:"Payment processed successfully."},
  {label:"Packed & Ready",desc:"Your items have been packed for shipping."},
  {label:"Out for Delivery",desc:"Your order is on its way!"},
  {label:"Delivered",desc:"Your order has been delivered. Enjoy!"},
];
function trackOrder(){
  const num=document.getElementById('order-num').value.trim().toUpperCase();
  const order=fakeOrders[num];
  const res=document.getElementById('order-result');
  const meta=document.getElementById('order-meta');
  const steps=document.getElementById('track-steps');
  if(!order){
    res.style.display='block';
    meta.innerHTML='<div class="om-row"><span class="om-key">Status</span><span class="om-val" style="color:#c05050;">Order not found. Check your order number.</span></div>';
    steps.innerHTML='';
    return;
  }
  res.style.display='block';
  meta.innerHTML=
    '<div class="om-row"><span class="om-key">Order #</span><span class="om-val">'+num+'</span></div>'+
    '<div class="om-row"><span class="om-key">Item</span><span class="om-val">'+order.items+'</span></div>'+
    '<div class="om-row"><span class="om-key">Total</span><span class="om-val">'+order.total+'</span></div>'+
    '<div class="om-row"><span class="om-key">Date</span><span class="om-val">'+order.date+'</span></div>'+
    '<div class="om-row"><span class="om-key">Address</span><span class="om-val">'+order.addr+'</span></div>';
  steps.innerHTML=stepLabels.map((s,i)=>{
    const cls=i<order.status?'done':(i===order.status?'active':'pending');
    const icon=i<order.status?'✓':(i===order.status?'→':'○');
    return '<div class="track-step"><div class="step-dot '+cls+'">'+icon+'</div><div class="step-info"><h4>'+s.label+'</h4><p>'+s.desc+'</p></div></div>';
  }).join('');
}

// ─── DONATION MODAL ───
function openModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.add('active');
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) {
    modal.classList.remove('active');
  }
}

function submitDonation(event) {
  event.preventDefault();
  const name = document.getElementById('don_name').value.trim();
  const amount = document.getElementById('don_amount').value;
  const phone = document.getElementById('don_phone').value.trim();
  const bank = document.getElementById('selectedBank').value;
  const receipt = document.getElementById('receiptInput').files[0];

  if (!name || !amount || !phone || !bank || !receipt) {
    alert('Please fill all required fields and upload receipt.');
    return;
  }

  document.getElementById('donationSuccess').classList.add('active');
}

function copyAccNum() {
  const accNum = document.getElementById('dispAccNum').textContent;
  navigator.clipboard.writeText(accNum).then(() => {
    alert('Account number copied to clipboard!');
  });
}

function previewReceipt(input) {
  if (input.files && input.files[0]) {
    const file = input.files[0];
    if (file.size > 5 * 1024 * 1024) {
      alert('File size must be less than 5MB');
      input.value = '';
      return;
    }
    const reader = new FileReader();
    reader.onload = function(e) {
      document.getElementById('previewImg').src = e.target.result;
      document.getElementById('receiptPreview').style.display = 'block';
      document.getElementById('receiptZone').classList.add('has-preview');
    };
    reader.readAsDataURL(file);
  }
}

function removeReceipt(event) {
  event.stopPropagation();
  document.getElementById('receiptInput').value = '';
  document.getElementById('previewImg').src = '';
  document.getElementById('receiptPreview').style.display = 'none';
  document.getElementById('receiptZone').classList.remove('has-preview');
}

function setupDonationModal() {
  const bankCards = document.querySelectorAll('.bank-card');
  bankCards.forEach(card => {
    card.addEventListener('click', function() {
      bankCards.forEach(c => c.classList.remove('selected'));
      this.classList.add('selected');
      const bank = this.getAttribute('data-bank');
      document.getElementById('selectedBank').value = bank;
      updateBankDetails(bank);
    });
  });
}

document.addEventListener('DOMContentLoaded', setupDonationModal);

function updateBankDetails(bank) {
  const details = {
    'Awash': { name: 'Awash International Bank', holder: 'Dale Kale Hiwet Church', account: '1234567890123' },
    'CBE': { name: 'Commercial Bank of Ethiopia', holder: 'Dale Kale Hiwet Church', account: '9876543210987' },
    'NIB': { name: 'Nib International Bank', holder: 'Dale Kale Hiwet Church', account: '4567890123456' },
    'Abyssinia': { name: 'Bank of Abyssinia', holder: 'Dale Kale Hiwet Church', account: '7890123456789' },
    'Anbesa': { name: 'Anbesa International Bank', holder: 'Dale Kale Hiwet Church', account: '3210987654321' }
  };

  const detail = details[bank];
  if (detail) {
    document.getElementById('dispBankName').textContent = detail.name;
    document.getElementById('dispAccName').textContent = detail.holder;
    document.getElementById('dispAccNum').textContent = detail.account;
    document.getElementById('bankDetailsBox').style.display = 'block';
  }
}

// ─── INIT ───
renderShop();
renderMedia();
renderGallery();
renderEvents();
renderMembers();
setupDonationModal();