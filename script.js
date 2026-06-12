const API = "https://open.er-api.com/v6/latest/USD";
const CRYPTO_API = "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,binancecoin,solana,ripple&vs_currencies=usd";

let rates = {};
let crypto = {};
let selected = "UZS";

const container = document.querySelector(".money-container");

// 🌍 kurs
async function getRates(){
  const res = await fetch(API);
  const data = await res.json();
  rates = data.rates;

  showRates();
  autoConvert();
}

// 🪙 crypto
async function getCrypto(){
  const res = await fetch(CRYPTO_API);
  crypto = await res.json();
}

// 📊 cards
function showRates(){

  const list = [
    {name:"🇺🇿 O‘zbekiston", cur:"UZS"},
    {name:"🇺🇸 AQSh", cur:"USD"},
    {name:"🇪🇺 Yevropa", cur:"EUR"},
    {name:"🇷🇺 Rossiya", cur:"RUB"}
  ];

  const box = document.getElementById("rates");
  box.innerHTML = "";

  list.forEach(c=>{
    box.innerHTML += `
      <div class="card">
        ${c.name} <br>
        1 USD = ${rates[c.cur]} ${c.cur}
      </div>
    `;
  });

  // 🪙 crypto qo‘shamiz
  box.innerHTML += `
    <div class="card">
      🪙 Bitcoin: $${crypto.bitcoin?.usd || "..."} <br>
      🟣 Ethereum: $${crypto.ethereum?.usd || "..."} <br>
      🟡 BNB: $${crypto.binancecoin?.usd || "..."}
    </div>
  `;
}

// 🧮 real-time convert
document.getElementById("amount").addEventListener("input", autoConvert);

function autoConvert(){
  let amount = document.getElementById("amount").value;

  if(!amount){
    document.getElementById("result").innerText = "";
    return;
  }

  let result = amount * rates[selected];

  document.getElementById("result").innerText =
    `${amount} USD = ${result.toLocaleString()} ${selected}`;
}

// 💵 animatsiya
function createMoney(){
  const el = document.createElement("div");
  el.classList.add("money");

  el.innerText = "💵";
  el.style.left = Math.random()*window.innerWidth + "px";
  el.style.animationDuration = (3 + Math.random()*4)+"s";

  container.appendChild(el);

  setTimeout(()=>el.remove(),8000);
}

// 🔄 start
setInterval(getRates, 3000);
setInterval(getCrypto, 5000);
setInterval(createMoney, 300);

getRates();
getCrypto();
