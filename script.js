
function showSection(id) {
    document.getElementById("home").style.display = "none";
    document.getElementById("gallery").style.display = "none";
    document.getElementById("info").style.display = "none";

    document.getElementById(id).style.display = "block";
}

// ===== SLIDER =====
const images = [
    "bali1.jpg",
    "bali2.jpg",
    "bali3.jpg"
];

let index = 0;

function nextSlide() {
    index++;
    if(index >= images.length) {
        index = 0;
    }
    document.getElementById("sliderImage").src = images[index];
}

function prevSlide() {
    index--;
    if(index < 0) {
        index = images.length - 1;
    }
    document.getElementById("sliderImage").src = images[index];
}


const facts = [
    "Bali nazywane jest Wyspą Bogów.",
    "Na wyspie znajduje się ponad 20 000 świątyń.",
    "Większość mieszkańców wyznaje hinduizm.",
    "Bali słynie z pięknych zachodów słońca."
];

function showFact() {
    let random = Math.floor(Math.random() * facts.length);
    document.getElementById("fact").innerText = facts[random];
}


function checkQuiz() {
    let score = 0;

    let answers = document.querySelectorAll("input[type='radio']:checked");

    for(let i = 0; i < answers.length; i++) {
        score += parseInt(answers[i].value);
    }

    document.getElementById("result").innerText =
        "Twój wynik: " + score + " / 3";
}
