// Soal Matematika SD
const questions = [
    { q: "5 + 3 = ?", options: ["6", "8", "9", "7"], answer: 1 },
    { q: "10 - 4 = ?", options: ["5", "7", "6", "4"], answer: 2 },
    { q: "6 × 2 = ?", options: ["12", "10", "14", "8"], answer: 0 },
    { q: "15 ÷ 3 = ?", options: ["4", "5", "6", "3"], answer: 1 },
    { q: "7 + 2 = ?", options: ["8", "10", "9", "11"], answer: 2 },
    { q: "9 - 5 = ?", options: ["3", "4", "5", "6"], answer: 1 },
    { q: "3 × 3 = ?", options: ["6", "9", "12", "3"], answer: 1 },
    { q: "12 ÷ 4 = ?", options: ["2", "7", "4", "3"], answer: 3 },
    { q: "8 + 1 = ?", options: ["10", "8", "9", "7"], answer: 2 },
    { q: "14 - 7 = ?", options: ["6", "5", "7", "8"], answer: 1 }
];

let index = 0;
let score = 0;
let timer;

const correctSound = document.getElementById("correctSound");
const wrongSound = document.getElementById("wrongSound");

function mulaiKuis() {
    document.getElementById("dashboard").classList.add("hidden");
    document.getElementById("quizBox").classList.remove("hidden");
    loadSoal();
}

function loadSoal() {
    const q = questions[index];
    
    document.getElementById("question").innerText = q.q;
    document.getElementById("current").innerText = index + 1;

    const optBox = document.getElementById("options");
    optBox.innerHTML = "";

    q.options.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerText = opt;
        btn.onclick = () => jawab(i);
        optBox.appendChild(btn);
    });

    startTimer();
}

function startTimer() {
    let time = 20;
    document.getElementById("timer").innerText = time;

    clearInterval(timer);

    timer = setInterval(() => {
        time--;
        document.getElementById("timer").innerText = time;

        if (time <= 0) {
            clearInterval(timer);
            nextQuestion();
        }
    }, 1000);
}

function jawab(i) {
    clearInterval(timer);

    if (i === questions[index].answer) {
        score++;
        correctSound.play();
    } else {
        wrongSound.play();
    }

    nextQuestion();
}

function nextQuestion() {
    index++;
    if (index >= questions.length) {
        selesai();
    } else {
        loadSoal();
    }
}

function selesai() {
    document.getElementById("quizBox").classList.add("hidden");
    document.getElementById("resultBox").classList.remove("hidden");

    document.getElementById("scoreText").innerText =
        `Kamu mendapatkan skor ${score} dari 10 soal.`;
}
