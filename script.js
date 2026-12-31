/* CONTENT EDITING: Update the arrays below with your own titles, prices, YouTube links and download URLs. */
const premiumItems = [
 {title:'AI Video Creation Masterclass',desc:'AI प्रयोग गरेर आकर्षक भिडियो बनाउने चरणबद्ध कोर्स।',price:'Get it for Price',tag:'FEATURED COURSE',poster:'p1',demo:'',buy:'https://wa.me/9779746591390'},
 {title:'3D Cartoon & Animation Skills',desc:'क्यारेक्टर, दृश्य र एनिमेसन बनाउने सिकाइ।',price:'Get it for Price',tag:'ANIMATION SERIES',poster:'p2',demo:'',buy:'https://wa.me/9779746591390'},
 {title:'Prompt Engineering Toolkit',desc:'AI बाट राम्रो नतिजा लिन उपयोगी prompt र workflow।',price:'Get it for Price',tag:'DIGITAL TOOLKIT',poster:'p3',demo:'',buy:'https://wa.me/9779746591390'}
];
// Paste a YouTube video/Short URL into url. The card will open the video in a preview window.
const seriesItems = [
 {title:'AI Creator Shorts',type:'YouTube Shorts',url:'https://youtube.com/@arjun_technical837'},
 {title:'Video Creation Series',type:'Watch the Series',url:'https://youtube.com/@arjun_technical837'},
 {title:'Latest Tutorials',type:'New from Arjun Technical',url:'https://youtube.com/@arjun_technical837'},
 {title:'Behind the Creation',type:'Creator Videos',url:'https://youtube.com/@arjun_technical837'}
];
// Replace each download value with the real public file URL when you have a file ready.
const freeItems = [
 {title:'Brass Band Ringtone',meta:'Free audio download',icon:'♫',download:''},
 {title:'iPhone Useful Files',meta:'Free resource pack',icon:'▣',download:''},
 {title:'Creator Starter Pack',meta:'Free creator resources',icon:'✧',download:''}
];
const skillItems = [
 {title:'AI Video Skill File',meta:'Prompts • Workflow • Guide',icon:'✦'},
 {title:'3D Animation Skill File',meta:'Character • Scene • Motion',icon:'◈'},
 {title:'Prompt Engineering Pack',meta:'Ready-to-use AI prompts',icon:'⌘'}
];
const $=s=>document.querySelector(s);
function ytId(url){if(!url)return '';try{const u=new URL(url);if(u.hostname.includes('youtu.be'))return u.pathname.slice(1);if(u.searchParams.get('v'))return u.searchParams.get('v');const m=u.pathname.match(/\/(?:shorts|embed|live)\/([^/?]+)/);return m?m[1]:''}catch{return ''}}
function render(){
 $('#premiumGrid').innerHTML=premiumItems.map((x,i)=>`<article class="premium-card"><div class="poster ${x.poster}"><div><div class="poster-tag">${x.tag}</div><div class="poster-title">${x.title}</div></div></div><div class="card-body"><h3>${x.title}</h3><p>${x.desc}</p><div class="price-row"><span class="price">${x.price}<small>PREMIUM ACCESS</small></span><span style="font-size:10px;color:#8f95a3">COURSE ${String(i+1).padStart(2,'0')}</span></div><div class="card-actions"><button class="mini-btn" data-demo="${i}">▶ Watch Demo Class</button><a class="mini-btn gold" href="${x.buy}" target="_blank" rel="noopener">Get Price ↗</a></div></div></article>`).join('');
 $('#seriesTrack').innerHTML=seriesItems.map((x,i)=>`<article class="series-card"><a href="${x.url}" target="_blank" rel="noopener"><div class="series-thumb"><span style="position:absolute;top:12px;left:13px;color:#e8c47b;font-size:9px;letter-spacing:2px">EPISODE ${String(i+1).padStart(2,'0')}</span></div><div class="series-info"><h3>${x.title}</h3><small>${x.type} · Open video ↗</small></div></a></article>`).join('');
 $('#freeGrid').innerHTML=freeItems.map(x=>`<article class="free-card"><div class="file-icon">${x.icon}</div><div><h3>${x.title}</h3><p>${x.meta}</p>${x.download?`<a class="download-link" href="${x.download}" download>Download free ↓</a>`:`<span class="download-link">Download link coming soon</span>`}</div></article>`).join('');
 $('#skillGrid').innerHTML=skillItems.map(x=>`<article class="skill-card"><div class="file-icon">${x.icon}</div><div><h3>${x.title}</h3><p>${x.meta}</p><a class="download-link" href="#support">Get details ↗</a></div></article>`).join('');
 $('#year').textContent=new Date().getFullYear();
}
function openDemo(i){const x=premiumItems[i],id=ytId(x.demo);$('#modalContent').innerHTML=`<div class="eyebrow">PREVIEW CLASS</div><h3>${x.title}</h3>${id?`<iframe class="video-frame" src="https://www.youtube.com/embed/${id}" title="Demo class" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`:`<div class="empty-demo"><div><div style="font-size:32px">▶</div><b>Demo video will appear here</b><p>Add your YouTube demo link in <code>script.js</code> → premiumItems → demo.</p></div></div>`}<p>पूरा कोर्स र मूल्यको जानकारीका लागि <a style="color:var(--gold)" href="${x.buy}" target="_blank" rel="noopener">WhatsApp मा सम्पर्क गर्नुहोस् ↗</a></p>`;$('#demoModal').classList.add('open');$('#demoModal').setAttribute('aria-hidden','false')}
document.addEventListener('click',e=>{const b=e.target.closest('[data-demo]');if(b)openDemo(Number(b.dataset.demo));const s=e.target.closest('[data-scroll]');if(s){const track=document.getElementById(s.dataset.scroll);track.scrollBy({left:s.classList.contains('next')?track.clientWidth*.8:-track.clientWidth*.8,behavior:'smooth'})}});
$('#modalClose').addEventListener('click',()=>{$('#demoModal').classList.remove('open');$('#demoModal').setAttribute('aria-hidden','true');$('#modalContent').innerHTML=''});$('#demoModal').addEventListener('click',e=>{if(e.target.id==='demoModal')$('#modalClose').click()});$('#menuToggle').addEventListener('click',()=>$('#nav').classList.toggle('open'));$('#nav').addEventListener('click',e=>{if(e.target.tagName==='A')$('#nav').classList.remove('open')});render();
