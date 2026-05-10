// ======================
// NAVIGATION DOM
// ======================

const homePage = document.getElementById("home");
const menuPage = document.getElementById("menu");
const orderPage = document.getElementById("order");
const vibesPage = document.getElementById("vibes");
const aboutPage = document.getElementById("about");

const navLinks = document.querySelectorAll(".menu a");


// Hide All Sections
function hideAllSections(){

  homePage.style.display = "none";
  menuPage.style.display = "none";
  orderPage.style.display = "none";
  vibesPage.style.display = "none";
  aboutPage.style.display = "none";

}


// Show Home Default
hideAllSections();

homePage.style.display = "flex";


// Navbar Menu Click
navLinks.forEach((link) => {

  link.addEventListener("click", (e) => {

    e.preventDefault();

    const target = link.getAttribute("href");

    hideAllSections();

    if(target === "#home"){

      homePage.style.display = "flex";

    }

    if(target === "#menu"){

      menuPage.style.display = "block";
      orderPage.style.display = "block";

    }

    if(target === "#vibes"){

      vibesPage.style.display = "block";

    }

    if(target === "#about"){

      aboutPage.style.display = "block";

    }

  });

});


// ======================
// NAVBAR EFFECT
// ======================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

  if(window.scrollY > 50){

    navbar.style.background = "rgba(0,0,0,.8)";
    navbar.style.backdropFilter = "blur(20px)";

  }else{

    navbar.style.background = "rgba(255,255,255,.05)";

  }

});


// ======================
// BUTTON ORDER
// ======================

const orderBtn = document.querySelector(".btn-order");

orderBtn.addEventListener("click", () => {

  hideAllSections();

  menuPage.style.display = "block";
  orderPage.style.display = "block";

});


// ======================
// EXPLORE MENU
// ======================

const exploreBtn = document.querySelector(".btn-primary");

exploreBtn.addEventListener("click", () => {

  hideAllSections();

  menuPage.style.display = "block";
  orderPage.style.display = "block";

});


// ======================
// WATCH VIBES
// ======================

const watchBtn = document.querySelector(".btn-secondary");

watchBtn.addEventListener("click", () => {

  hideAllSections();

  vibesPage.style.display = "block";

});


// ======================
// BUY BUTTON
// ======================

const buyButtons = document.querySelectorAll(".buy-btn");

buyButtons.forEach((button) => {

  button.addEventListener("click", () => {

    hideAllSections();

    menuPage.style.display = "block";
    orderPage.style.display = "block";

  });

});


// ======================
// CARD HOVER EFFECT
// ======================

const cards = document.querySelectorAll(".card");

cards.forEach((card) => {

  card.addEventListener("mouseenter", () => {

    card.style.boxShadow =
      "0 0 35px rgba(34,211,238,.5)";

  });

  card.addEventListener("mouseleave", () => {

    card.style.boxShadow = "none";

  });

});


// ======================
// ORDER FORM
// ======================

const orderForm = document.getElementById("orderForm");
const historyList = document.getElementById("historyList");

orderForm.addEventListener("submit", (e) => {

  e.preventDefault();

  const name = document.getElementById("name").value;
  const drink = document.getElementById("drink").value;
  const table = document.getElementById("table").value;
  const payment = document.getElementById("payment").value;

  if(name === "" || drink === "" || table === ""){

    alert("Lengkapi form terlebih dahulu.");
    return;

  }

  // Create History Card
  const historyCard = document.createElement("div");

  historyCard.classList.add(
    "bg-black/30",
    "border",
    "border-white/10",
    "rounded-2xl",
    "p-6",
    "mb-4"
  );

  historyCard.innerHTML = `

    <h3 class="text-2xl font-bold text-cyan-400 mb-3">
      ${name}
    </h3>

    <p class="text-gray-300">
      Pesanan: ${drink}
    </p>

    <p class="text-gray-300">
      Nomor Meja: ${table}
    </p>

    <p class="text-gray-300">
      Pembayaran: ${payment}
    </p>

  `;

  historyList.prepend(historyCard);

  alert("Order berhasil dibuat.");

  orderForm.reset();

});