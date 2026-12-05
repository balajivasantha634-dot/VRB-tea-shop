// ===== Change these two lines to your real details =====
const WHATSAPP_NUMBER = "919999999999"; // country code + number, no + or spaces
const SHOP_NAME = "VRB Tea Shop";
// =======================================================

const MENU = [
  {id:1, name:"Classic Chai", desc:"Milk tea simmered with fresh ginger.", price:15},
  {id:2, name:"Masala Tea", desc:"Cardamom, clove and cinnamon in every cup.", price:20},
  {id:3, name:"Elaichi Tea", desc:"Light, fragrant cardamom tea.", price:20},
  {id:4, name:"Ginger Tea", desc:"Sharp and warming, good for cold days.", price:20},
  {id:5, name:"Green Tea", desc:"Plain and clean, no milk or sugar.", price:25},
  {id:6, name:"Lemon Tea", desc:"Black tea with fresh lemon.", price:20},
  {id:7, name:"Black Tea", desc:"Strong brew, served without milk.", price:15},
  {id:8, name:"Iced Tea", desc:"Chilled lemon tea over ice.", price:35}
];

let cart = {};
try { cart = JSON.parse(localStorage.getItem("vrb-cart")) || {}; } catch (e) { cart = {}; }

const $ = id => document.getElementById(id);
const money = n => "₹" + n;

function save(){ try { localStorage.setItem("vrb-cart", JSON.stringify(cart)); } catch (e) {} }

function renderMenu(){
  $("items").innerHTML = MENU.map(m => `
    <div class="item">
      <h3>${m.name}</h3><p>${m.desc}</p>
      <div class="row"><span class="price">${money(m.price)}</span>
      <button onclick="add(${m.id})">Add to cart</button></div>
    </div>`).join("");
}

function add(id){ cart[id] = (cart[id] || 0) + 1; update(); }
function change(id, d){ cart[id] = (cart[id] || 0) + d; if (cart[id] <= 0) delete cart[id]; update(); }

function update(){
  const rows = MENU.filter(m => cart[m.id]);
  const total = rows.reduce((s, m) => s + m.price * cart[m.id], 0);
  const count = rows.reduce((s, m) => s + cart[m.id], 0);
  $("count").textContent = count;
  $("total").textContent = money(total);
  $("lines").innerHTML = rows.length ? rows.map(m => `
    <div class="line"><span>${m.name} (${money(m.price)})</span>
      <span class="qty"><button onclick="change(${m.id},-1)" aria-label="Remove one ${m.name}">−</button>
      ${cart[m.id]}
      <button onclick="change(${m.id},1)" aria-label="Add one ${m.name}">+</button></span>
      <strong>${money(m.price * cart[m.id])}</strong></div>`).join("")
    : '<p class="empty">Your cart is empty. Add a tea from the menu.</p>';
  const lines = rows.map(m => `${cart[m.id]} x ${m.name} = ${money(m.price * cart[m.id])}`);
  const text = `Hello ${SHOP_NAME}, I would like to order:\n${lines.join("\n")}\nTotal: ${money(total)}`;
  $("wa").href = rows.length ? `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}` : "#cart";
  $("wa").onclick = e => { if (!rows.length) { e.preventDefault(); alert("Add at least one tea to your cart first."); } };
  save();
}

$("clear").onclick = () => { cart = {}; update(); };
renderMenu();
update();
