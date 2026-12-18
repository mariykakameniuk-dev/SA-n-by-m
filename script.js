const products = document.getElementById("products");
const search = document.getElementById("search");
const columnsSelect = document.getElementById("columnsSelect");

const filterButtons = document.querySelectorAll(".buttons button");

function setActiveButton(tag){
  filterButtons.forEach(btn=>btn.classList.remove("active"));

  const activeBtn = [...filterButtons].find(btn =>
    btn.getAttribute("onclick")?.includes(`'${tag}'`)
  );

  if(activeBtn){
    activeBtn.classList.add("active");
  }
}

const items = [


{name:"Подарунковий набір ГУРМАНСЬКИЙ",tags:"свічка + дифузор + спрей",holiday:"spring",desc:"дифузор ANGRY PISTACHIO + свічка VANILLA AND MILK CHOCOLATE + спрей SALTED BUTTER CROISSANT",oldPrice: 2597,price: 2099,icon:"✨",img:"images/one.jpg"},
{name:"Подарунковий набір СОКОВИТИЙ",tags:"свічка + дифузор + спрей",holiday:"spring",desc:"дифузор DARK GRAPE & BLACKBERRY + свічка DRUNK CHERRY + спрей DARK GRAPE & BLACKBERRY",oldPrice: 2597,price: 2099,icon:"✨",img:"images/two.jpg"},
{name:"Подарунковий набір ПРЯНИЙ",tags:"свічка + дифузор + спрей",holiday:"spring",desc:"дифузор TONKA WOOD + свічка VANILLA + спрей HOTEL SANTAL",oldPrice: 2747,price: 2199,icon:"✨",img:"images/three.jpg"},
{name:"Подарунковий набір BOUDOIR SECRET",tags:"свічка + дифузор",holiday:"spring",desc:"дифузор SECRET + свічка SECRET",oldPrice: 2798,price: 2199,icon:"✨",img:"images/four.jpg"},
{name:"Подарунковий набір BOUDOIR PUR PUR",tags:"свічка + дифузор",holiday:"spring",desc:"дифузор PUR PUR + свічка PUR PUR",oldPrice: 2798,price: 2199,icon:"✨",img:"images/five.jpg"},
{name:"Подарунковий набір CHOCOLATE LAYER CAKE",tags:"свічка + дифузор + спрей",holiday:"spring",desc:"дифузор CHOCOLATE LAYER CAKE + свічка CHOCOLATE LAYER CAKE + спрей SALTED BUTTER CROISSANT",oldPrice: 2647,price: 2099,icon:"✨",img:"images/six.jpg"},
{name:"Подарунковий набір GINGERBREAD",tags:"свічка + дифузор + спрей",holiday:"spring",desc:"дифузор GINGERBREAD + свічка GINGERBREAD + спрей SALTED BUTTER CROISSANT",oldPrice: 2647,price: 2099,icon:"✨",img:"images/seven.jpg"},
{name:"Подарунковий набір GINGERBREAD",tags:"свічка + дифузор + спрей",holiday:"spring",desc:"дифузор FLUFFY PANCAKES + свічка FLUFFY PANCAKES + спрей SALTED BUTTER CROISSANT",oldPrice: 2647,price: 2099,icon:"✨",img:"images/eight.jpg"},
{name:"Подарунковий набір HAZELNUT LATTE",tags:"мило + лосьйон + гель + крем",holiday:"spring",desc:"мило HAZELNUT LATTE + лосьйон HAZELNUT LATTE + гель HAZELNUT LATTE + крем HAZELNUT LATTE",oldPrice: 2596,price: 2099,icon:"✨",img:"images/nine.jpg"},
{name:"Подарунковий набір SUGAR PORN",tags:"мило + лосьйон + гель + крем",holiday:"spring",desc:"мило SUGAR PORN + лосьйон SUGAR PORN + гель SUGAR PORN + крем SUGAR PORN",oldPrice: 2596,price: 2099,icon:"✨",img:"images/ten.jpg"},
{name:"Подарунковий набір RASPBERRY WOOD",tags:"мило + лосьйон + гель + крем",holiday:"spring",desc:"мило RASPBERRY WOOD + лосьйон RASPBERRY WOOD + гель RASPBERRY WOOD + крем RASPBERRY WOOD",oldPrice: 2596,price: 2099,icon:"✨",img:"images/eleven.jpg"},
{name:"Подарунковий набір Pur Pur",tags:"мило + лосьйон + гель + крем",holiday:"spring",desc:"мило Pur Pur + лосьйон Pur Pur + гель Pur Pur + крем Pur Pur",oldPrice: 2596,price: 2099,icon:"✨",img:"images/twelve.jpg"},


  
/* КРЕМ */

{name:"Крем + Гідрейтер",tags:"крем гідрейтер",desc:" крем + гідрейтер",oldPrice: 958,price: 858,icon:"🧴💋",img:"images/hydrater-krem.jpg"},
{name:"Крем + Максимайзер",tags:"крем",desc:" крем + максимайзер",oldPrice: 958,price: 858,icon:"🧴💋",img:"images/krem-max.jpg"},
{name:"3 Крема",tags:"крем",desc:" 3 крема",oldPrice: 1197,price: 1089,icon:"🧴🧴🧴",img:"images/3-krema.jpg"},
{name:"Парфум10 + Крем",tags:"крем парфум",desc:" парфум 10 мл + крем",oldPrice: 1148,price: 989,icon:"🌸🧴",img:"images/parfum-krem.jpg"},
{name:"Лосьйон250 + Крем",tags:"лосьйон крем",desc:" лосьйон250 + крем",oldPrice: 1248,price: 1089,icon:"🧴💚",images:["images/krem.jpg","images/losyon250.jpg"]},
{name:"Тверде мило + Крем",tags:"мило крем",desc:" тверде мило + крем",oldPrice: 948,price: 819,icon:"🧼🧴",img:"images/soap-krem.jpg"},


  
/* ПАРФУМИ */
{name:"Парфум10 + Максимайзер",tags:"парфум",desc:" парфум10 + максимайзер",oldPrice: 1308,price: 1158,icon:"🌸💋",images:["images/maximazer.jpg","images/parfum10.jpg"]},
{name:"Парфум10 + Парфум50",tags:"парфум",desc:" парфум 10 мл + парфум 50 мл",oldPrice: 3048,price: 2589,icon:"🌸💫",images:["images/parfum10.jpg","images/parfum50.jpg"]},
{name:"Міксологія",tags:"парфум",desc:" 5 парфумів 10 мл",oldPrice: 3745,price: 2996,icon:"🌺✨",img:"images/mixology.jpg"},

/* ДІМ */
{name:"2 Дифузора",tags:"диф",desc:" 2 дифузора",oldPrice: 1898,price: 1698,icon:"🏠🏠",img:"images/2-dif.jpg"},
{name:"Свічка + Дифузор",tags:"диф",desc:" свічка + дифузор",oldPrice: 1848,price: 1640,icon:"🕯️🏠",images:["images/svichka.jpg","images/dif.jpg"]},
{name:"8 Дифузорів",tags:"диф",desc:" 8 дифузорів",oldPrice: 8541,price: 6643,icon:"🏠✨",img:"images/8-dif.jpg"},

/* ТІЛО */
{name:"Лосьйон250 + Гель250 + Крем",tags:"лосьйон250 + гель250 + крем",desc:" лосьйон + гель + крем",oldPrice: 2047,price: 1839,icon:"💚🧴",img:"images/body-set1.jpg"},
{name:"Гель100 + Лосьйон100",tags:"лосьйон гель",desc:" гель100 + лосьйон100",oldPrice: 948,price: 748,icon:"💚💧",img:"images/body-set2.jpg"},
{name:"Лосьйон250 + Гель250",tags:"лосьйон гель",desc:" лосьйон250 + гель250",oldPrice: 1648,price: 1429,icon:"💚✨",img:"images/body-set3.jpg"},
{name:"Інтим250 + Гель250",tags:"гель",desc:" інтим250 + гель250",oldPrice: 1598,price: 1329,icon:"💗💧",img:"images/intim-gel.jpg"},
{name:"Део + Гель250",tags:"гель",desc:" део + гель250",oldPrice: 1498,price: 1319,icon:"🌿💧",img:"images/deo-gel.jpg"},

/* МІСТ */

  
/* 🌸 ВЕСНА */
{name:"Подарунковий набір Улюблені креми 3шт",tags:"крем",holiday:"spring",desc:"крем Фісташка + крем Шуга порн + крем Маракуя",oldPrice: 1197,price: 969,icon:"✨",img:"images/lovely.jpg"},
{name:"Подарунковий набір ДЛЯ СУМОЧКИ 2.0",tags:"крем бальзам",holiday:"spring",desc:" крем Шуга порн + крем Маракуя + бальзам Лола",oldPrice: 1277,price: 1019,icon:"🏠✨",img:"images/for-bag2.jpg"},
{name:"Подарунковий набір ДЛЯ СУМОЧКИ",tags:"spring крем парфум",holiday:"spring",desc:" парфум10 La La Lovely + бальзам брелок Glow On, Girl + крем маракуя 30 мл + крум шуга 15 мл ",oldPrice: 1816,price: 1449,icon:"👛💄",img:"images/for-bag.jpg"},
{name:"Подарунковий набір ДЛЯ ПОДРУЖОК",tags:"spring крем бальзам",holiday:"spring",desc:"бальзам брелок Glow On, Girl + бальзам брелок Халва + крем Sugar Porn 15 мл + крем Маракуя 15 мл ",oldPrice: 1516,price: 1199,icon:"💕✨",img:"images/for-girls.jpg"},{name:"Подарунковий набір УЛЮБЛЕНІ КРЕМИ",tags:"spring крем ",holiday:"spring",mothersDay:true,desc:"5 кремів",oldPrice: 1795,price: 1399,icon:"🧴💕",img:"images/favorite-creams.jpg"},

  

];

function show(data){
  products.innerHTML = "";

  data.forEach(item => {

    let imageBlock = item.img
      ? `<img src="${item.img}" class="photo">`
      : item.images
        ? `<div class="images">${item.images.map(img => `<img src="${img}">`).join("")}</div>`
        : `<div class="no-image">Нема фото</div>`;

    const discount = (item.oldPrice && item.price) ? (item.oldPrice - item.price) : 0;

    products.innerHTML += `
      <div class="card">

        ${imageBlock}

        <div class="title">${item.name}</div>
        <div class="desc">${item.desc}</div>
        
        
${item.mothersDay ? `<div class="badge pink">🌷 День матері</div>` : ""}

        <div class="price-box">
          <div class="old">Стара ціна: ${item.oldPrice} грн</div>
          <div class="new">Ціна: ${item.price} грн</div>
          <div class="save">Знижка: -${discount} грн</div>
        </div>

      </div>
    `;
  });

  addCatTapEffect();
}

function filterTag(tag){

  setActiveButton(tag);

  products.innerHTML = `
    <div class="skeleton"></div>
    <div class="skeleton"></div>
    <div class="skeleton"></div>
    <div class="skeleton"></div>
  `;

  setTimeout(()=>{

    if(tag === "all") return show(items);

    if(tag === "весняні"){
      return show(items.filter(i => i.holiday === "spring"));
    }

    show(items.filter(i => i.tags.includes(tag)));

  },150);
}

search.addEventListener("input",()=>{
  const val = search.value.toLowerCase();
  show(items.filter(i =>
    i.name.toLowerCase().includes(val) ||
    i.tags.toLowerCase().includes(val) ||
    i.desc.toLowerCase().includes(val)
  ));
});

columnsSelect.addEventListener("change",()=>{
  products.style.gridTemplateColumns=`repeat(${columnsSelect.value},1fr)`;
});

show(items);

function toggleDarkMode(){
  document.body.classList.toggle("dark");
}

function createPetal(){

  const petal = document.createElement("div");
  petal.classList.add("petal");

  const petals = [
    "images/bereza.png",
    "images/dub.png"
  ];

  const randomPetal =
    petals[Math.floor(Math.random()*petals.length)];

  petal.style.backgroundImage = `url(${randomPetal})`;

  petal.style.left = Math.random() * 100 + "vw";

  const size = 18 + Math.random() * 18;

  petal.style.width = size + "px";
  petal.style.height = size + "px";

  petal.style.animationDuration =
    (9 + Math.random() * 6) + "s";

  petal.style.opacity =
    0.7 + Math.random() * 0.3;

  petal.style.transform =
    `rotate(${Math.random()*360}deg)`;

  document.body.appendChild(petal);

  setTimeout(()=>{
    petal.remove();
  },12000);
}

setInterval(()=>{
  createPetal();
},700);


const cat = document.getElementById("cat-popup");

function showCat(){
  cat.classList.remove("hidden");
  cat.classList.add("show");

  setTimeout(() => {
    cat.classList.remove("show");
    cat.classList.add("hide");
  }, 2000);

  setTimeout(() => {
    cat.classList.remove("hide");
    cat.classList.add("hidden");
  }, 2800);
}

function randomCat(){
  const delay = 8000 + Math.random() * 12000; // 8–20 сек
  setTimeout(() => {
    showCat();
    randomCat();
  }, delay);
}

randomCat();

const catCard = document.getElementById("cat-card");

function catFromCards(){
  catCard.classList.add("show");

  setTimeout(()=>{
    catCard.classList.remove("show");
    catCard.classList.add("hide");
  }, 2000);

  setTimeout(()=>{
    catCard.classList.remove("hide");
  }, 2600);
}

setInterval(()=>{
  if(Math.random() < 0.4){
    catFromCards();
  }
}, 7000);

const catCursor = document.getElementById("cat-cursor");

document.addEventListener("mousemove",(e)=>{
  catCursor.style.transform =
    `translate(${e.clientX + 10}px, ${e.clientY + 10}px)`;
});


function addCatTapEffect(){

  const cards = document.querySelectorAll(".card");

  cards.forEach(card=>{
    card.addEventListener("mouseenter",()=>{

      const cat = document.createElement("div");
      cat.textContent = "🐾";
      cat.style.position = "absolute";
      cat.style.top = "10px";
      cat.style.right = "10px";
      cat.style.fontSize = "24px";

      cat.classList.add("cat-tap");

      card.style.position = "relative";
      card.appendChild(cat);

      setTimeout(()=>{
        cat.remove();
      },400);
    });
  });
}

addCatTapEffect();

