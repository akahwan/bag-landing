{
const C={cognac:["#a6542a","#7d3a19"],choco:["#3a2b23","#221812"],natural:["#d9c3a3","#b49a76"]};
const BG={cognac:"#f1dccb",choco:"#e2d8d0",natural:"#efe6d6"};
const P=[
 {id:"t1",name:"데일리 토트",type:"tote",cat:"토트",col:"cognac",price:289000,desc:"A4 서류와 13인치 노트북이 들어가는 기본형",tag:"베스트"},
 {id:"c1",name:"미니 크로스백",type:"cross",cat:"크로스",col:"natural",price:168000,desc:"휴대폰·지갑·키만 넣는 가벼운 외출용"},
 {id:"b1",name:"롤탑 백팩",type:"pack",cat:"백팩",col:"choco",price:349000,desc:"윗부분을 말아 용량을 조절하는 백팩",tag:"신제품"},
 {id:"l1",name:"엔벨로프 클러치",type:"clutch",cat:"클러치",col:"cognac",price:132000,desc:"봉투 모양 덮개에 똑딱 단추 하나"},
 {id:"t2",name:"쇼퍼 토트 라지",type:"tote",cat:"토트",col:"choco",price:319000,desc:"주말 장보기와 짧은 여행까지"},
 {id:"c2",name:"새들 크로스백",type:"cross",cat:"크로스",col:"cognac",price:214000,desc:"말안장에서 따온 둥근 실루엣"}
];
const S=[
 ["가죽 고르기","한 장의 원피에서 흉터와 주름을 피해 가장 고른 부분만 골라 씁니다.","M12 44 Q20 14 32 20 Q44 10 52 40 Q40 56 32 50 Q22 58 12 44Z"],
 ["재단","종이 패턴을 대고 칼로 한 조각씩 잘라냅니다. 오차는 0.5mm 안쪽.","M10 54 L44 20 M40 14 L54 10 L50 24 Z"],
 ["손바느질","왁스 먹인 실과 바늘 두 개로 새들 스티치. 한 땀이 끊겨도 풀리지 않아요.","M8 32 H56 M14 26 l4 12 M26 26 l4 12 M38 26 l4 12 M50 26 l4 12"],
 ["엣지 마감","잘린 단면을 다듬고 왁스로 문질러 광을 냅니다. 이 과정만 세 번.","M16 50 Q32 10 48 50 M12 50 H52"]
];
const Z=[["데일리 토트","38×30×12cm","780g","13인치 노트북"],["쇼퍼 토트 라지","46×34×16cm","920g","15인치 노트북"],["미니 크로스백","20×14×6cm","310g","휴대폰·지갑"],["새들 크로스백","24×20×8cm","420g","장지갑·파우치"],["롤탑 백팩","30×42×13cm","1.1kg","15인치 노트북"],["엔벨로프 클러치","28×17×2cm","210g","태블릿 미니"]];

const won=n=>n.toLocaleString("ko-KR")+"원";

function bag(type,col,id){
 const [a,d]=C[col];const st="#f4e6d4";const dash='stroke-dasharray="5 5"';
 if(type==="tote")return `<svg viewBox="0 0 200 200"><ellipse cx="100" cy="186" rx="78" ry="8" fill="#000" opacity=".12"/><path d="M68 74 C68 24 132 24 132 74" fill="none" stroke="${d}" stroke-width="9" stroke-linecap="round"/><path d="M36 70 H164 L172 180 H28Z" fill="${a}"/><path d="M130 70 H164 L172 180 H138Z" fill="${d}" opacity=".45"/><path d="M36 70 H164" stroke="#fff" stroke-opacity=".25" stroke-width="3"/><path d="M44 80 H156 L162 170 H38Z" fill="none" stroke="${st}" stroke-width="1.6" ${dash} opacity=".8"/></svg>`;
 if(type==="cross")return `<svg viewBox="0 0 200 200"><ellipse cx="100" cy="186" rx="64" ry="7" fill="#000" opacity=".12"/><path d="M48 96 C40 30 160 30 152 96" fill="none" stroke="${d}" stroke-width="6"/><rect x="40" y="88" width="120" height="92" rx="26" fill="${a}"/><path d="M118 88 H134 A26 26 0 0 1 160 114 V154 A26 26 0 0 1 134 180 H118Z" fill="${d}" opacity=".4"/><path d="M40 112 A24 24 0 0 1 64 88 H136 A24 24 0 0 1 160 112 V128 Q100 150 40 128Z" fill="${d}"/><path d="M48 116 A18 18 0 0 1 66 96 H134 A18 18 0 0 1 152 116 V124 Q100 142 48 124Z" fill="none" stroke="${st}" stroke-width="1.5" ${dash} opacity=".8"/><rect x="92" y="130" width="16" height="12" rx="3" fill="#c9a56a"/></svg>`;
 if(type==="pack")return `<svg viewBox="0 0 200 200"><ellipse cx="100" cy="188" rx="62" ry="7" fill="#000" opacity=".12"/><path d="M84 40 C84 18 116 18 116 40" fill="none" stroke="${d}" stroke-width="7"/><rect x="44" y="36" width="112" height="148" rx="30" fill="${a}"/><path d="M124 36 H126 A30 30 0 0 1 156 66 V154 A30 30 0 0 1 126 184 H124Z" fill="${d}" opacity=".45"/><path d="M44 66 Q100 76 156 66 V56 Q100 64 44 56Z" fill="${d}"/><rect x="64" y="110" width="72" height="56" rx="14" fill="${d}" opacity=".55"/><rect x="70" y="116" width="60" height="44" rx="10" fill="none" stroke="${st}" stroke-width="1.5" ${dash} opacity=".8"/><rect x="94" y="70" width="12" height="30" rx="4" fill="${d}"/><rect x="92" y="92" width="16" height="10" rx="2" fill="#c9a56a"/></svg>`;
 return `<svg viewBox="0 0 200 200"><ellipse cx="100" cy="170" rx="76" ry="7" fill="#000" opacity=".12"/><rect x="26" y="70" width="148" height="92" rx="12" fill="${a}"/><path d="M140 70 H162 A12 12 0 0 1 174 82 V150 A12 12 0 0 1 162 162 H140Z" fill="${d}" opacity=".4"/><path d="M26 76 Q26 70 34 70 H166 Q174 70 174 76 L100 124Z" fill="${d}"/><path d="M38 78 H162 L100 116Z" fill="none" stroke="${st}" stroke-width="1.5" ${dash} opacity=".8"/><circle cx="100" cy="122" r="6" fill="#c9a56a"/></svg>`;
}

// hero shelf: three bags + hang tag
const sh=document.getElementById("shelf");
const inner=s=>s.replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"");
sh.innerHTML=`<rect x="0" y="396" width="1200" height="24" fill="#6e2e13"/><rect x="0" y="392" width="1200" height="4" fill="#b8693f"/>
<g transform="translate(150,170) scale(1.15)">${inner(bag("cross","natural"))}</g>
<g transform="translate(410,10) scale(1.95)">${inner(bag("tote","cognac"))}</g>
<g id="tagswing" style="transform-origin:600px 150px;animation:swing 4s ease-in-out infinite"><path d="M600 150 L620 200" stroke="#f3ece3" stroke-width="2"/><g transform="translate(600 196) rotate(-14)"><rect width="74" height="44" rx="6" fill="#2747d8"/><circle cx="12" cy="22" r="5" fill="#8f3f1d"/><text x="44" y="29" fill="#fff" font-size="18" font-weight="800" text-anchor="middle" font-family="Gothic A1,sans-serif">담</text></g></g>
<g transform="translate(800,140) scale(1.3)">${inner(bag("pack","choco"))}</g>`;

let cart={};
try{cart=JSON.parse(localStorage.getItem("dam-cart")||"{}")||{}}catch(e){cart={}}
const save=()=>{try{localStorage.setItem("dam-cart",JSON.stringify(cart))}catch(e){}};

const cats=["전체",...new Set(P.map(p=>p.cat))];
let cur="전체";
const chips=document.getElementById("chips"),grid=document.getElementById("grid");
function drawChips(){chips.innerHTML=cats.map(c=>`<button class="chip" type="button" data-c="${c}" aria-pressed="${c===cur}">${c}</button>`).join("")}
function drawGrid(){
 grid.innerHTML=P.filter(p=>cur==="전체"||p.cat===cur).map(p=>`<article class="card">
  <div class="pic" style="background:${BG[p.col]}">${bag(p.type,p.col)}</div>
  ${p.tag?`<span class="tag">${p.tag}</span>`:""}
  <div class="row"><h3>${p.name}</h3><span class="price">${won(p.price)}</span></div>
  <p>${p.desc}</p>
  <button class="btn add${cart[p.id]?" on":""}" type="button" data-id="${p.id}">${cart[p.id]?`담김 · ${cart[p.id]}개`:"장바구니 담기"}</button>
 </article>`).join("");
}
chips.addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;cur=b.dataset.c;drawChips();drawGrid()});
grid.addEventListener("click",e=>{const b=e.target.closest(".add");if(!b)return;cart[b.dataset.id]=(cart[b.dataset.id]||0)+1;save();drawGrid();drawCart()});

document.getElementById("steps").innerHTML=S.map(s=>`<div class="step"><svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="${s[2]}"/></svg><h3>${s[0]}</h3><p>${s[1]}</p></div>`).join("");
document.getElementById("sizes").innerHTML=Z.map(r=>`<tr><td>${r[0]}</td><td class="n">${r[1]}</td><td class="n">${r[2]}</td><td>${r[3]}</td></tr>`).join("");

const items=document.getElementById("items"),drawer=document.getElementById("drawer"),dim=document.getElementById("dim");
function drawCart(){
 const ids=Object.keys(cart).filter(k=>cart[k]>0&&P.some(p=>p.id===k));
 let n=0,t=0;
 items.innerHTML=ids.length?ids.map(k=>{const p=P.find(x=>x.id===k);n+=cart[k];t+=p.price*cart[k];return `<div class="it"><div class="mini" style="background:${BG[p.col]}">${bag(p.type,p.col)}</div><div><b>${p.name}</b><div style="font-size:14px;color:var(--soft)">${won(p.price)}</div></div><div class="qty"><button type="button" data-q="-1" data-id="${k}" aria-label="빼기">−</button><span>${cart[k]}</span><button type="button" data-q="1" data-id="${k}" aria-label="더하기">+</button></div></div>`}).join(""):`<p class="empty">아직 담은 가방이 없어요.</p>`;
 document.getElementById("cnt").textContent=n;
 document.getElementById("total").textContent=won(t);
 document.getElementById("ship").textContent=t===0?"":t>=50000?"무료배송 적용":"배송비 3,000원 별도";
}
items.addEventListener("click",e=>{const b=e.target.closest("[data-q]");if(!b)return;const k=b.dataset.id;cart[k]=Math.max(0,(cart[k]||0)+Number(b.dataset.q));if(!cart[k])delete cart[k];save();drawCart();drawGrid()});
const open=v=>{drawer.classList.toggle("open",v);dim.classList.toggle("open",v);drawer.setAttribute("aria-hidden",String(!v));document.getElementById("omsg").textContent=""};
document.getElementById("openCart").addEventListener("click",()=>open(true));
document.getElementById("closeCart").addEventListener("click",()=>open(false));
dim.addEventListener("click",()=>open(false));
document.addEventListener("keydown",e=>{if(e.key==="Escape")open(false)});
document.getElementById("order").addEventListener("click",()=>{document.getElementById("omsg").textContent=Object.keys(cart).length?"샘플 페이지라 실제 주문은 접수되지 않아요. 결제 연동은 다음 단계에서 붙이면 됩니다.":"먼저 가방을 담아 주세요."});

document.getElementById("sub").addEventListener("submit",e=>{
 e.preventDefault();const v=document.getElementById("em").value.trim();const m=document.getElementById("msg");
 m.textContent=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)?"입력 확인 완료 (샘플이라 실제로 저장·발송되지는 않아요).":"이메일 주소를 다시 확인해 주세요.";
});

drawChips();drawGrid();drawCart();
}
