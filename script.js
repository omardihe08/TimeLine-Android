/* VARIABLES */

const timeline = document.querySelector('.timeline');
const items = document.querySelectorAll('.timeline li');

const cards = document.querySelectorAll('.card');
const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalText = document.getElementById('modal-text');
const closeBtn = document.querySelector('.close');

const androidTab = document.getElementById("androidTab");
const iosTab = document.getElementById("iosTab");

const androidItems = document.querySelectorAll(".android-item");
const iosItems = document.querySelectorAll(".ios-item");


// ANIMACIÓN AL BAJAR

function animateOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;

  items.forEach(item => {

    // Si el item está oculto no se anima
    if (item.classList.contains("hidden")) return;

    const boxTop = item.getBoundingClientRect().top;

    if (boxTop < triggerBottom && boxTop > 0) {
      item.classList.add('show');
    } else {
      item.classList.remove('show');
    }
  });

  const timelineTop = timeline.getBoundingClientRect().top;

  if (timelineTop < triggerBottom) {
    timeline.classList.add('animate');
  } else {
    timeline.classList.remove('animate');
  }
}

window.addEventListener('scroll', animateOnScroll);
animateOnScroll();


// MODAL

cards.forEach(card => {
  card.addEventListener('click', () => {
    modalTitle.textContent = card.dataset.title;
    modalText.textContent = card.dataset.info;
    modal.style.display = 'flex';
  });
});

closeBtn.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});


// CAMBIO DE TEMA ANDROID O IOS

function showAndroid() {
  document.body.classList.remove("ios-mode");

  androidTab.classList.add("active");
  iosTab.classList.remove("active");

  androidItems.forEach(item => {
    item.classList.remove("hidden");
    item.classList.remove("show"); // se reinicia animación
  });

  iosItems.forEach(item => {
    item.classList.add("hidden");
    item.classList.remove("show");
  });

  animateOnScroll();
}

function showIOS() {
  document.body.classList.add("ios-mode");

  iosTab.classList.add("active");
  androidTab.classList.remove("active");

  androidItems.forEach(item => {
    item.classList.add("hidden");
    item.classList.remove("show");
  });

  iosItems.forEach(item => {
    item.classList.remove("hidden");
    item.classList.remove("show"); //  se reinicia animación
  });

  animateOnScroll();
}

androidTab.addEventListener("click", showAndroid);
iosTab.addEventListener("click", showIOS);

// Android visible al cargar
showAndroid();
