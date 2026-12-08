const ZOMATO="https://www.zomato.com/raipur/chai-govindam-devendra-nagar/order";
// Swiggy: replace with the exact Chai Govindam restaurant page once the owner shares it
const SWIGGY="https://www.swiggy.com/search?query=Chai%20Govindam";
const $=s=>document.querySelector(s);
document.querySelectorAll("[data-z]").forEach(a=>a.href=ZOMATO);
document.querySelectorAll("[data-s]").forEach(a=>a.href=SWIGGY);
// Sections and names exactly as on the printed menu: [section, hindi, items, note]. Item: [name, detail, price, bestseller?]
const S=[
["Dhoodh Wali Chai","दूध वाली चाय",[["Aapki Wali Chai","125 ml · Special / Fiki","₹30"],["Gudd Ki Chai","125 ml","₹50"],["Elaichi Chai","125 ml","₹40"],["Adrak Elaichi","125 ml","₹40",1],["Irani Chai","125 ml","₹60"],["Masala Chai","125 ml","₹60"]]],
["Sehat Wali Chai","सेहत वाली चाय",[["Lemon Tea","125 ml · Jaggery | Honey","₹30 | ₹40",1],["Black Tea","125 ml · Jaggery | Honey","₹25 | ₹35"],["Green Tea","125 ml · Regular | Ginger | Lemon Honey","₹30 | ₹40 | ₹50"],["Kahwa","125 ml · Girnar","₹30"]]],
["Coffee","कॉफ़ी",[["Regular Hot","125 ml","₹40"],["Kulhad Coffee","125 ml","₹50"],["Black Coffee","125 ml","₹30"]]],
["Milk","दूध",[["Bornvita Milk","140 ml","₹40"],["Badam Milk","140 ml","₹50"]]],
["Thanda","ठंडा",[["Butter Milk","200 ml","₹50"],["Plain Lassi","200 ml","₹60"],["Mango Lassi","200 ml","₹90"],["Nimbu Pani","300 ml","₹60"],["Mint Lemonade","300 ml","₹80"],["Lemon Mint Iced Tea","300 ml","₹80"],["Cold Coffee","300 ml","₹100",1],["Cold Coffee With Icecream","300 ml","₹120"]]],
["Shakes","शेक्स",[["Kesar Mango","300 ml","₹100"],["Sitafal","300 ml","₹130"],["Gulkand","300 ml","₹130"],["Anjeer","300 ml","₹130",1]]],
["Barni Se Savouries","बर्नी से नमकीन",[["Atta Biscuits","3 pcs","₹15"],["Ajwain Khari","3 pcs","₹15"],["Garlic Toast","3 pcs","₹15"],["Gujrati Kachori","2 pcs","₹15"],["Mathri","5 pcs","₹15",1],["Cake Rusk","3 pcs","₹15"],["Aloo Chakoli","4 pcs","₹15"],["Mobile Khakhra","50 gm","₹20"]]],
["Dessert","मीठा",[["Tea Time Cake","Slice | Loaf","₹30 | ₹400"],["Brownie","1 slice","₹80"],["Nutella Brownie","1 slice","₹100"]]],
["All Day Nashta","दिन भर का नाश्ता",[["Poha","225 gm","₹45",1],["Dahi Poha","300 gm","₹55"],["Upma","300 gm","₹60"],["Chhole Poha","350 gm","₹65"]]],
["Bread, Bun & Toast","ब्रेड, बन और टोस्ट",[["Bread Butter","2 bread","₹30"],["Butter Toast","1 bread","₹40"],["Dudh Bread","1 bread","₹65",1],["Bun Maska","1 bun","₹55",1],["Jam Bun Maska","1 bun","₹70"],["Nutella Bun Maska","1 bun","₹80"]]],
["Small Bites","छोटी भूख",[["Veg Roll","250 gm","₹100"],["Paneer Roll","300 gm","₹120"]]],
["Govindam Special","गोविन्दम स्पेशल",[["Paneer Bhurji Paav","2 pav","₹75",1],["Aloo Cheese Burger","1 burger","₹75"],["Khakhara Pizza","1 pc","₹80"],["Veg Khakhara Sandwich","2 pc","₹100"],["Papadi Chat","150 gm","₹60",1],["Mini Kachori Chat","200 gm","₹70"]]],
["Sandwich","सैंडविच",[["Bombay Aloo","2 bread","₹110"],["Veg Cheese Grilled","2 bread","₹110"],["Cheese Corn","2 bread","₹110",1],["Paneer Masala","2 bread","₹130"],["Cheese Chutney","2 bread","₹100"],["Cheese Garlic","2 bread","₹110"]]],
["Maggi","मैगी",[["Plain Butter","250 gm","₹70"],["Veg Masala","300 gm","₹80"],["Schezwan Maggi","300 gm","₹90"],["Cream Cheese","300 gm","₹100",1],["Paneer Masala","300 gm","₹100"]]],
["Jain Special","जैन स्पेशल",[["Upma","200 gm","₹60"],["Paneer Bhurji Pav","2 pav","₹75"],["Khakhara Pizza","1 pc","₹80"],["Paneer Masala Sandwich","","₹130"],["Cheese Corn Sandwich","","₹110"],["Cheese Chutney Sandwich","","₹110"]],"It will take 10-15 mins to prepare."]];
const MOODS={"Stressed":["Adrak Elaichi","Garlic Toast","Ginger-elaichi chai to calm you down, with crunchy garlic toast."],"Healthy":["Lemon Tea","Poha","Jaggery lemon tea with a light, fresh poha."],"Hot day":["Lemon Mint Iced Tea","Nimbu Pani","Cool, zesty and refreshing."],"Very hungry":["Paneer Bhurji Paav","Masala Chai","A filling pav with a strong cup of masala chai."],"Sweet tooth":["Nutella Bun Maska","Kulhad Coffee","Nutella bun maska with earthy kulhad coffee."]};
const MH={"Stressed":"टेंशन में","Healthy":"सेहत वाली","Hot day":"गर्मी में","Very hungry":"भूख लगी है","Sweet tooth":"मीठा चाहिए"};
const tabs=$("#tabs"),items=$("#items"),moods=$("#moods"),combo=$("#combo"),q=$("#q"),trayb=$("#trayb"),tr=$("#tray");let cur="Bestsellers",pick=null,tray={};
function find(n){for(const sec of S)for(const it of sec[2])if(it[0]===n)return{it,k:sec[0]}}
const PL=it=>it[2].split("|").map(x=>x.trim()),VS=it=>it[1].split("·").pop().split("|").map(x=>x.trim());
function row(si,ii,hl,extra){const it=S[si][2][ii],pr=PL(it),m=pr.length>1,pt=it[1].split("·"),base=m?(pt.length>1?pt[0].trim():""):it[1],det=[base,extra].filter(Boolean).join(" · "),vs=m?VS(it):[];
const pp=m?pr.map((p,v)=>`<button class="pv" data-a="${si}.${ii}.${v}" aria-label="Add ${it[0]} ${vs[v]} to tray"><span>${vs[v]}</span><b>${p}</b></button>`).join(""):`<span class="pr">${pr[0]}</span><button class="add" data-a="${si}.${ii}.0" aria-label="Add ${it[0]} to tray">+</button>`;
return`<div class="row${(hl.includes(it[0])||qv&&it[0].toLowerCase().includes(qv))?" hl":""}"><div class="nm"><b>${it[0]}</b>${it[3]?'<span class="seal">★ Bestseller</span>':""}${det?`<small>${det}</small>`:""}</div><i class="dots"></i><div class="pp">${pp}</div></div>`}
let qv="";
function hlN(){return pick?MOODS[pick].slice(0,2):[]}
const PN=p=>p===0?"Cover":p===1?"Bestsellers":p===17?"Thank you":S[p-2][0];
function pg(p,hl){
if(p===0)return`<div class="cvr"><div class="cin"><small>चाय गोविन्दम</small><h3>Chai<br>Govindam</h3><span class="ln"></span><b>MENU</b><em>मेन्यू</em><p style="margin:6px 0 0">सपनों को जगाए रखे</p><i>Tap to open ›</i></div></div>`;
if(p===17)return`<div class="pgi cl"><div class="slogan">साथ हँसिये, मुस्कुराइए, जीते रहिए।<br>चाय सी ही है ज़िंदगी, पीते रहिए।</div><p class="note">Prices are inclusive of taxes. Extra packaging charges apply on delivery. Please don’t forget to take the bill.</p><div class="tb" style="justify-content:center"><a class="btn zo sm" href="${ZOMATO}" target="_blank" rel="noopener">Order on Zomato</a><a class="btn sw sm" href="${SWIGGY}" target="_blank" rel="noopener">Order on Swiggy</a></div><p class="note">Tap + on any dish to build your tray.</p><div class="pn">— 18 —</div></div>`;
let t,hi,rows,note="";
if(p===1){t="Bestsellers";hi="बेस्टसेलर";rows=S.map((sec,si)=>sec[2].map((it,ii)=>it[3]?row(si,ii,hl,sec[0]):"").join("")).join("")}
else{const sec=S[p-2];t=sec[0];hi=sec[1];rows=sec[2].map((_,ii)=>row(p-2,ii,hl)).join("");if(sec[3])note=`<p class="sn">${sec[3]}</p>`}
return`<div class="pgi"><h3 class="bh">${t}<span>${hi}</span></h3>${note}<div class="rows">${rows}</div><div class="wm">${hi}</div><div class="pn">— ${p+1} —</div></div>`}
items.innerHTML='<div class="book"><div class="bin" id="bin"><div class="bdl"></div><div class="bdr"></div><div id="lv"></div></div></div>';
const bin=$("#bin"),lv=$("#lv"),bp=$("#bp"),bn=$("#bn"),bi=$("#bi"),mm=matchMedia("(min-width:900px)");
let fl=0,leaves=[],L=9,single=false;
const maxF=()=>single?17:9;
function vis(){return single?[fl]:fl===0?[0]:fl===9?[17]:[2*fl-1,2*fl]}
function sync(){bin.classList.toggle("closed",!single&&fl===0);bin.classList.toggle("end",!single&&fl===9);
const v=vis();bi.textContent=v.map(PN).join(" · ");bp.disabled=fl===0;bn.disabled=fl===maxF();
[...tabs.children].forEach(x=>x.setAttribute("aria-pressed",v.includes(+x.dataset.p)))}
function build(){single=!mm.matches;L=single?18:9;lv.innerHTML="";leaves=[];const hl=hlN();
for(let k=0;k<L;k++){const e=document.createElement("div");e.className="leaf";
e.innerHTML=`<div class="face pf">${pg(single?k:2*k,hl)}<button class="tn r" data-t="1" aria-label="Next page" type="button">›</button></div>`+(single?"":`<div class="face pb">${pg(2*k+1,hl)}<button class="tn l" data-t="-1" aria-label="Previous page" type="button">‹</button></div>`);
const f=k<fl;e.classList.toggle("f",f);e.style.zIndex=f?k:L-k;lv.append(e);leaves.push(e)}sync()}
function setLeaf(k,on,d){setTimeout(()=>{const e=leaves[k];if(!e)return;e.style.zIndex=200;e.classList.toggle("f",on);setTimeout(()=>e.style.zIndex=on?k:L-k,520)},d)}
function flipTo(t){t=Math.max(0,Math.min(maxF(),t));if(t===fl)return;const n=Math.abs(t-fl),g=n>2?80:0;
if(t>fl)for(let k=fl;k<t;k++)setLeaf(k,true,(k-fl)*g);else for(let k=fl-1;k>=t;k--)setLeaf(k,false,(fl-1-k)*g);fl=t;sync()}
function goPage(p){flipTo(single?Math.min(p,17):Math.ceil(p/2))}
lv.addEventListener("click",e=>{const t=e.target.closest("[data-t]");if(t)flipTo(fl+ +t.dataset.t);else if(e.target.closest(".cvr"))flipTo(1)});
bp.onclick=()=>flipTo(fl-1);bn.onclick=()=>flipTo(fl+1);
let sx=0;items.addEventListener("touchstart",e=>{sx=e.touches[0].clientX},{passive:true});items.addEventListener("touchend",e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>60&&!e.target.closest("button"))flipTo(fl+(d<0?1:-1))});
document.addEventListener("keydown",e=>{if(/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName))return;const r=items.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;if(e.key==="ArrowRight")flipTo(fl+1);if(e.key==="ArrowLeft")flipTo(fl-1)});
mm.onchange=()=>{const p=single?fl:(fl===0?0:2*fl-1);single=!mm.matches;fl=single?p:Math.ceil(p/2);build()};
function chip(t,hi,k,fn,p){const b=document.createElement("button");b.className="chip";b.dataset.k=k;b.innerHTML=`${t}<small>${hi}</small>`;b.onclick=fn;p.append(b);return b}
chip("Bestsellers","बेस्टसेलर","b",()=>goPage(1),tabs).dataset.p=1;
S.forEach(([t,hi],si)=>{chip(t,hi,t,()=>goPage(si+2),tabs).dataset.p=si+2});
q.oninput=()=>{qv=q.value.trim().toLowerCase();build();if(qv){const si=S.findIndex(x=>x[2].some(y=>y[0].toLowerCase().includes(qv)));if(si>=0)goPage(si+2)}};
Object.keys(MOODS).forEach(m=>chip(m,MH[m],m,()=>{pick=pick===m?null:m;[...moods.querySelectorAll(".chip")].forEach(x=>x.setAttribute("aria-pressed",x.dataset.k===pick));
if(pick){const[a,b2,n]=MOODS[pick],A=find(a),Bb=find(b2);combo.innerHTML=`Try <b>${a}</b> (${A.it[2]}) with <b>${b2}</b> (${Bb.it[2]}). ${n}`;combo.classList.add("on");build();goPage(S.findIndex(x=>x[0]===A.k)+2)}else{combo.classList.remove("on");build()}},moods));
build();
// tray (build-your-order estimator)
function lines(){return Object.entries(tray).map(([k,n])=>{const[si,ii,v]=k.split(".").map(Number),it=S[si][2][ii],pr=PL(it);return{k,n,name:it[0]+(pr.length>1?" ("+VS(it)[v]+")":""),unit:+pr[v].match(/\d+/)[0]}})}
function upd(){const L=lines(),n=L.reduce((a,l)=>a+l.n,0),t=L.reduce((a,l)=>a+l.n*l.unit,0);trayb.hidden=!n;trayb.textContent=`Your tray · ${n} item${n>1?"s":""} · ₹${t}`;
$("#tl").innerHTML=L.map(l=>`<div class="tli"><span>${l.name}</span><span class="qc"><button data-m="${l.k}" aria-label="Remove one">−</button>${l.n}<button data-p="${l.k}" aria-label="Add one">+</button></span><b>₹${l.n*l.unit}</b></div>`).join("")||'<p class="mut">Your tray is empty.</p>';$("#tt").textContent="₹"+t;if(!n&&tr.open)tr.close()}
items.addEventListener("click",e=>{const b=e.target.closest("[data-a]");if(!b)return;tray[b.dataset.a]=(tray[b.dataset.a]||0)+1;upd();b.classList.add("pop");setTimeout(()=>b.classList.remove("pop"),250)});
tr.addEventListener("click",e=>{const t=e.target,m=t.dataset.m,p=t.dataset.p;if(m){tray[m]--;if(tray[m]<=0)delete tray[m]}if(p)tray[p]++;if(t.id==="tclr")tray={};if(t.id==="tcl"||t===tr)tr.close();upd()});
trayb.onclick=()=>{upd();tr.showModal()};
// Photos from chaigovindam.com (home-page slideshow and food photos). Reorder, add or delete entries to pick your favourites.
const W="https://chaigovindam.com/img/";
const PICS=[["slideshow/newsmile2.jpg","Smiles at Chai Govindam"],["newgallery/home/masala%20chai%2011.webp","Masala chai"],["slideshow/newsmile3.jpg","Friends over chai"],["newgallery/home/savouries.webp","Savouries"],["home_slider1.jpg","Chai Govindam cafe"],["newgallery/home/mint%20lemonade.webp","Mint lemonade"],["slideshow/newsmile4.jpg","Tea time at Chai Govindam"],["newgallery/home/HAR08736.webp","Burger"],["home_slider3.jpg","Chai Govindam cafe"],["slideshow/newsmile5.jpg","Chai moments"]].map(([f,a])=>[W+f,a]);
const gal=$("#gal"),lb=$("#lb");
PICS.forEach(([src,alt])=>{const b=document.createElement("button");b.type="button";b.setAttribute("aria-label","View photo: "+alt);
const i=document.createElement("img");i.src=src;i.alt=alt;i.loading="lazy";i.onerror=()=>{b.remove();chk()};
b.onclick=()=>{const x=lb.querySelector("img");x.src=i.src;x.alt=alt;lb.showModal()};b.append(i);gal.append(b)});
function chk(){if(!gal.children.length)$("#galnote").hidden=false}
lb.querySelector("button").onclick=()=>lb.close();lb.onclick=e=>{if(e.target===lb)lb.close()};
// Paraphrased from public Google reviews and shown without reviewer names: [label, summary, source]
const REVIEWS=[["Guest","Calls it the place to go for genuine snacks and really good tea.","Google review"],["Guest","Recommends trying the bun maska, the ginger tea and the chhole poha.","Google review"],["Guest","A good spot for tea lovers, with a tasty breakfast and plenty of variety.","Google review"],["Guest","Went with colleagues and enjoyed the special chai and a delicious bun maska.","Google review"],["Guest","A balanced 3.5 out of 5: a reliable Pandri stop for chai and bun maska, with decent taste, fair prices and a hygienic setting. Best for quick tea breaks.","Google review"],["Guest","Loves the taste of the tea, the neat packaging and the bun toast.","Public listing"],["Guest","Poha is a favourite, along with the fruit cake and bun maska. Calls it a must-visit for small bites.","Public listing"]];
$("#revs").innerHTML=REVIEWS.map(([n,t,so])=>`<div class="rev"><div class="q">“</div><p>${t}</p><div class="by">${n} <span>· ${so}</span></div></div>`).join("");
const LOCS=[["Pandri","Shyam Square, Near LIC Building, Pandri, 492004","https://maps.app.goo.gl/7mV6GfCatt6zd9yD6",480,1320,"8 AM – 10 PM"],["Pachpedi Naka","Shop 11, Arihant Complex, Pachpedi Naka, 492004","https://maps.app.goo.gl/qfZyxssceZAokN5y5",480,1320,"8 AM – 10 PM"],["Shankar Nagar","Opposite SMC Hospital","https://maps.app.goo.gl/yPJxP8Mt9Cx4T6sa9",570,1350,"9:30 AM – 10:30 PM"],["DDU Nagar","Gol Chowk, DDU Nagar","https://maps.app.goo.gl/9iogynSWQSgeP7iA7",480,1320,"8 AM – 10 PM"],["Fafadih","Pithalia Plaza, Fafadih, 492004","https://maps.app.goo.gl/yNPdNDLdHcoK8S4U9"],["Simga","Bilaspur Raipur Highway, NH 130, Chanderi","https://maps.app.goo.gl/nx5aF1964qB1xjcU6"]];
const ist=()=>{const d=new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Kolkata"}));return d.getHours()*60+d.getMinutes()};
const isOpen=(o,c)=>{const t=ist();return t>=o&&t<c};
$("#locs").innerHTML=LOCS.map(([a,b,u,o,c,l])=>`<a class="loc" href="${u}" target="_blank" rel="noopener"><div><b>${a}</b><span>${b}</span><span>${o?`<em class="ob ${isOpen(o,c)?"on":"off"}">${isOpen(o,c)?"Open now":"Closed now"}</em>${l}`:"Check Google Maps for hours"}</span></div></a>`).join("");
const ocs=document.querySelectorAll("#oc,#oc2"),op=isOpen(480,1320);
ocs.forEach(e=>{e.className="oc "+(op?"on":"off");e.textContent=op?"Open now · till 10 PM":"Closed now · opens 8 AM"});
const h=Math.floor(ist()/60);$("#tod").textContent=(h<11?"Subah ki chai":h<16?"Dopahar ki chai":h<20?"Shaam ki chai":"Raat ki chai")+" · Raipur";
const gp=$("#gp");gp.oninput=()=>{$("#gpn").textContent=gp.value;$("#gpt").textContent="₹"+gp.value*120};
const tog=$("#tog"),links=$("#links");
tog.onclick=()=>{const o=links.classList.toggle("open");tog.setAttribute("aria-expanded",o)};links.onclick=()=>links.classList.remove("open");
$("#f").onsubmit=e=>{e.preventDefault();const s=encodeURIComponent("Website message: "+$("#t").value),b=encodeURIComponent("Name: "+$("#n").value+"\n\n"+$("#m").value);location.href="mailto:ea@chaigovindam.com?subject="+s+"&body="+b};


if(matchMedia("(prefers-reduced-motion:reduce)").matches)document.querySelectorAll(".badge animate").forEach(a=>a.remove());
// 3D tilt of the chai badge following the pointer
const hero=$("#home"),bdg=document.querySelector(".badge");
hero.addEventListener("pointermove",e=>{const r=bdg.getBoundingClientRect(),c=v=>Math.max(-1,Math.min(1,v));
bdg.style.setProperty("--ry",c((e.clientX-r.left-r.width/2)/r.width)*25+"deg");bdg.style.setProperty("--rx",c(-(e.clientY-r.top-r.height/2)/r.height)*25+"deg")});
hero.addEventListener("pointerleave",()=>{bdg.style.setProperty("--ry","0deg");bdg.style.setProperty("--rx","0deg")});
// ---- About section: icons, steps, flip cards, rotating word, counters ----
const IC={drop:'<path pathLength="1" d="M24 5C24 5 10 21 10 30a14 14 0 0 0 28 0C38 21 24 5 24 5Z"/><path pathLength="1" d="M17 31a7 7 0 0 0 5 6"/>',
leaf:'<path pathLength="1" d="M9 39C9 19 23 8 40 8c0 18-10 33-31 31Z"/><path pathLength="1" d="M9 39 29 19"/>',
pot:'<path pathLength="1" d="M9 22h30v12a6 6 0 0 1-6 6H15a6 6 0 0 1-6-6Z"/><path pathLength="1" d="M5 22h38"/><path pathLength="1" d="M18 16c0-4 4-4 4-8M28 16c0-4 4-4 4-8"/>',
cup:'<path pathLength="1" d="M10 16h28l-5 22c-5 3-13 3-18 0Z"/><path pathLength="1" d="M10 16c5 4 23 4 28 0"/><path pathLength="1" d="M19 11c0-3 3-3 3-6M27 11c0-3 3-3 3-6"/>',
smile:'<circle pathLength="1" cx="24" cy="24" r="18"/><path pathLength="1" d="M16 28c4 6 12 6 16 0"/><path pathLength="1" d="M17 19v2M31 19v2"/>',
flame:'<path pathLength="1" d="M24 5c3 9 13 13 13 24a13 13 0 0 1-26 0c0-6 4-9 6-13 2 3 3 5 5 6 2-4 2-11 2-17Z"/><path pathLength="1" d="M19 34a5 5 0 0 0 10 0c0-3-3-4-5-8-2 3-5 5-5 8Z"/>'};
const ic=n=>`<span class="ib"><svg class="ic" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[n]}</svg></span>`;
const STEPS=[["drop","Fresh RO water","Every cup starts with RO water."],["leaf","Premium tea","Premium quality tea, brewed strong."],["pot","Desi spices","Adrak, elaichi, saunf and gud, just like ghar ki chai."],["cup","Mitti ka kulhad","Poured into a kulhad for stronger taste and aroma."],["smile","A shared smile","One cup, one small moment of togetherness."]];
const stepsEl=$("#steps");stepsEl.innerHTML=STEPS.map(([i,t,d],k)=>`<div class="stp">${ic(i)}<div><small>0${k+1}</small><b>${t}</b><p>${d}</p></div></div>`).join("");
let sk=0;setInterval(()=>{[...stepsEl.children].forEach((x,i)=>x.classList.toggle("on",i===sk));sk=(sk+1)%STEPS.length},1600);
const VALS=[["smile","Spread smiles","Make every visit a small moment of joy and togetherness."],["cup","Keep it desi","Kulhad chai and home-style flavours that remind you of home."],["drop","Quality you can trust","Premium tea, made with RO water."],["flame","Fresh and hygienic","Snacks made fresh in an open kitchen you can see."]];
$("#fcs").innerHTML=VALS.map(([i,t,d])=>`<div class="fc" tabindex="0" role="button" aria-label="${t}. ${d}"><div class="fci"><div class="fcf">${ic(i)}<b>${t}</b><small>Hover or tap to flip</small></div><div class="fcb"><b>${t}</b><p>${d}</p></div></div></div>`).join("");
document.querySelectorAll(".fc").forEach(c=>c.onclick=()=>c.classList.toggle("fp"));
const WD=["Smile","Happiness","Narration","Motivation","Togetherness","Love","Joy"];let wi=0;
setInterval(()=>{wi=(wi+1)%WD.length;const r=$("#rw");r.textContent=WD[wi];r.style.animation="none";void r.offsetWidth;r.style.animation=""},2100);
$("#nitems").dataset.to=S.reduce((n,x)=>n+x[2].length,0);
function countUp(el){const to=+el.dataset.to,t0=performance.now();(function f(t){const p=Math.min((t-t0)/1800,1);el.textContent=Math.floor(to*(1-Math.pow(1-p,3))).toLocaleString("en-IN")+(el.dataset.plus?"+":"");if(p<1)requestAnimationFrame(f)})(t0)}
// scroll reveal
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");e.target.querySelectorAll(".cn").forEach(countUp);io.unobserve(e.target)}}),{threshold:.15});
document.querySelectorAll("section .wrap>*,.bx").forEach(el=>{el.classList.add("rv");io.observe(el)});
// back to top
const toTop=$("#top");addEventListener("scroll",()=>toTop.classList.toggle("show",scrollY>600));toTop.onclick=()=>scrollTo({top:0,behavior:"smooth"});

// preloader, scroll progress, tray share
setTimeout(()=>{const pre=$("#pre");pre.classList.add("out");setTimeout(()=>pre.remove(),700)},1800);
const prog=$("#prog");addEventListener("scroll",()=>{const h=document.documentElement;prog.style.width=(scrollY/(h.scrollHeight-innerHeight||1)*100)+"%"},{passive:true});
$("#tshare").onclick=()=>{const L=lines();if(!L.length)return;const t="My Chai Govindam order:\n"+L.map(l=>`${l.n} x ${l.name} - ₹${l.n*l.unit}`).join("\n")+"\nTotal: ₹"+L.reduce((a,l)=>a+l.n*l.unit,0);
if(navigator.share)navigator.share({text:t}).catch(()=>{});else window.open("https://wa.me/?text="+encodeURIComponent(t),"_blank","noopener")};

// ---- "Which chai are you?" quiz ----
const QS=[["Your morning looks like…",[["Snooze, snooze, snooze","g"],["Up and running already","a"],["Loud and chaotic","m"],["Slow and light","l"]]],["Pick the weather",[["Pouring rain","a"],["Winter fog","g"],["Festival crowds","m"],["Bright sunny day","l"]]],["Your snack of choice",[["Bun maska","g"],["Poha","l"],["Mathri","m"],["Garlic toast","a"]]]];
const QR={a:["Adrak Elaichi","Kadak and dependable. You get things started, and people feel better around you.","₹40"],g:["Gudd Ki Chai","Warm, sweet and a little old-school. You make every place feel like home.","₹50"],m:["Masala Chai","Bold and full of spice. You are the life of every table.","₹60"],l:["Lemon Tea","Fresh, light and always up for a change. Easy to love.","₹30 | ₹40"]};
const qz=$("#qz");let qn=0,qsc={},qkey="";
function qrender(){if(qn<QS.length){const[t,o]=QS[qn];qz.innerHTML=`<small>Question ${qn+1} of ${QS.length}</small><h3>${t}</h3><div class="qo">${o.map(([x,k])=>`<button class="opt" data-k="${k}" type="button">${x}</button>`).join("")}</div>`}
else{qkey=Object.keys(qsc).sort((x,y)=>qsc[y]-qsc[x])[0];const[n,d,pr]=QR[qkey];qz.innerHTML=`<div class="qr"><small>You are…</small><h3>${n}</h3><p>${d}</p><span class="pr">${pr}</span><div class="tb"><button class="btn gd sm" id="qgo" type="button">Find it on the menu</button><button class="btn ol sm" id="qre" type="button">Play again</button></div></div>`}}
qz.addEventListener("click",e=>{const o=e.target.closest(".opt");if(o){qsc[o.dataset.k]=(qsc[o.dataset.k]||0)+1;qn++;qrender()}
if(e.target.id==="qre"){qn=0;qsc={};qrender()}
if(e.target.id==="qgo"){q.value=QR[qkey][0];q.oninput();$("#menu").scrollIntoView({behavior:"smooth"})}});
qrender();

// final touches: steam trail, cup click, waving footer name
const wm=document.querySelector(".wmk");wm.innerHTML=[...wm.textContent].map((c,i)=>`<span style="animation-delay:${i*.1}s">${c===" "?"&nbsp;":c}</span>`).join("");
const bd=document.querySelector(".badge");
bd.addEventListener("click",()=>{bd.classList.add("burst");const w=document.createElement("span");w.className="wah";w.textContent="Wah, garam!";bd.append(w);setTimeout(()=>{bd.classList.remove("burst");w.remove()},1400)});
if(matchMedia("(pointer:fine)").matches&&!matchMedia("(prefers-reduced-motion:reduce)").matches){let lp=0;addEventListener("pointermove",e=>{const n=performance.now();if(n-lp<70)return;lp=n;const d=document.createElement("i");d.className="puff";d.style.left=e.clientX+"px";d.style.top=e.clientY+"px";d.style.setProperty("--px",(Math.random()*30-15)+"px");document.body.append(d);d.onanimationend=()=>d.remove()})}
