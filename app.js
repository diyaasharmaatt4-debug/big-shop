// Replace these sample products and prices with your actual wholesale catalogue.
const products=[
 {id:1,name:"Rice",unit:"25 kg bag",price:1250,emoji:"🌾"},
 {id:2,name:"Wheat Flour",unit:"10 kg bag",price:420,emoji:"🌾"},
 {id:3,name:"Cooking Oil",unit:"5 litre tin",price:690,emoji:"🛢️"},
 {id:4,name:"Sugar",unit:"10 kg bag",price:460,emoji:"🧂"},
 {id:5,name:"Tea",unit:"1 kg pack",price:390,emoji:"🍵"},
 {id:6,name:"Biscuits",unit:"Assorted carton",price:520,emoji:"🍪"}
];
let cart={};
function money(n){return "₹"+n.toLocaleString("en-IN")}
function renderProducts(){
 const q=document.getElementById("search").value.toLowerCase();
 document.getElementById("products").innerHTML=products.filter(p=>p.name.toLowerCase().includes(q)).map(p=>`
 <article class="product"><div class="pic">${p.emoji}</div><h3>${p.name}</h3><div class="unit">${p.unit}</div><div class="price">${money(p.price)}</div><button class="add" onclick="add(${p.id})">Add to cart</button></article>`).join("") || "<p>No products found.</p>";
}
function add(id){cart[id]=(cart[id]||0)+1;updateCount()}
function updateCount(){document.getElementById("cartCount").textContent=Object.values(cart).reduce((a,b)=>a+b,0)}
function showCart(){
 let rows=Object.entries(cart).filter(([id,q])=>q>0).map(([id,q])=>{let p=products.find(x=>x.id==id);return `<div class="line"><div><b>${p.name}</b><div class="muted">${money(p.price)} each</div></div><div class="qty"><button onclick="change(${id},-1)">−</button> ${q} <button onclick="change(${id},1)">+</button></div></div>`});
 let total=Object.entries(cart).reduce((s,[id,q])=>s+products.find(p=>p.id==id).price*q,0);
 document.getElementById("modalContent").innerHTML=`<h2>Your Cart</h2>${rows.join("")||"<p>Your cart is empty.</p>"}<h3>Total: ${money(total)}</h3><h3>Shop details</h3><input id="shopName" class="field" placeholder="Shop name"><input id="owner" class="field" placeholder="Your name"><input id="phone" class="field" placeholder="Phone number"><textarea id="address" class="field" placeholder="Shop address in Amritsar"></textarea><button class="primary" onclick="placeOrder()">Send order on WhatsApp</button><p class="muted">Demo starter: add your WhatsApp number in app.js before using this order button.</p>`;
 openModal();
}
function change(id,n){cart[id]=Math.max(0,(cart[id]||0)+n);showCart();updateCount()}
function placeOrder(){
 // Add the shop's WhatsApp number below, with country code and digits only.
 const SHOP_WHATSAPP_NUMBER="91XXXXXXXXXX";
 if(SHOP_WHATSAPP_NUMBER.includes("X")){alert("Please add your BIG SHOP WhatsApp number in app.js first.");return}
 const name=document.getElementById("shopName").value,owner=document.getElementById("owner").value,phone=document.getElementById("phone").value,address=document.getElementById("address").value;
 if(!name||!owner||!phone||!address){alert("Please fill all shop details.");return}
 const lines=Object.entries(cart).filter(([id,q])=>q>0).map(([id,q])=>{let p=products.find(x=>x.id==id);return `${p.name} (${p.unit}) x ${q} = ${money(p.price*q)}`});
 if(!lines.length){alert("Your cart is empty.");return}
 const total=Object.entries(cart).reduce((s,[id,q])=>s+products.find(p=>p.id==id).price*q,0);
 const msg=`BIG SHOP ORDER%0AShop: ${name}%0AOwner: ${owner}%0APhone: ${phone}%0AAddress: ${address}%0A%0A${lines.join("%0A")}%0A%0ATotal: ${money(total)}`;
 window.open(`https://wa.me/${SHOP_WHATSAPP_NUMBER}?text=${msg}`,"_blank");
}
function showInfo(){document.getElementById("modalContent").innerHTML="<h2>BIG SHOP Help</h2><p>Wholesale ordering for shop owners in Amritsar.</p><p class='muted'>Contact details and delivery terms can be added here.</p>";openModal()}
function openModal(){document.getElementById("modal").classList.remove("hidden")}
function closeModal(){document.getElementById("modal").classList.add("hidden")}
renderProducts();