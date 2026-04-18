document.getElementById("formContato").addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const telefone = document.getElementById("telefone").value;
    const mensagem = document.getElementById("mensagem").value;

    const numero = "5521999999999"; // coloque seu número aqui

    const texto = `Olá, me chamo ${nome}%0A📞 Telefone: ${telefone}%0A📝 Mensagem: ${mensagem}`;

    const url = `https://wa.me/${numero}?text=${texto}`;

    window.open(url, "_blank");
});

const elements = document.querySelectorAll(".fade-in");

function showOnScroll() {
    const triggerBottom = window.innerHeight * 0.85;

    elements.forEach(el => {
        const boxTop = el.getBoundingClientRect().top;

        if (boxTop < triggerBottom) {
            el.classList.add("show");
        }
    });
}

window.addEventListener("scroll", showOnScroll);

window.addEventListener("scroll", function () {
    const header = document.querySelector("header");

    if (window.scrollY > 50) {
        header.style.background = "#020617";
        header.style.boxShadow = "0 5px 20px rgba(0,0,0,0.5)";
    } else {
        header.style.background = "transparent";
        header.style.boxShadow = "none";
    }
});

window.addEventListener("scroll", function () {
    const parallax = document.querySelector(".hero-parallax");

    let scrollPosition = window.pageYOffset;

    parallax.style.backgroundPositionY = scrollPosition * 0.5 + "px";
});

const cards = document.querySelectorAll(".fade-in");

function showCards() {
    const trigger = window.innerHeight * 0.85;

    cards.forEach(card => {
        const top = card.getBoundingClientRect().top;

        if (top < trigger) {
            card.classList.add("show");
        }
    });
}

window.addEventListener("scroll", showCards);