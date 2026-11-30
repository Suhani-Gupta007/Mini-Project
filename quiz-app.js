
let questions = [
    {
        question: "What is 2 + 2?",
        options: ["2", "4", "6", "8"],
        answer: "4"
    },
    {
        question: "Which language is used for styling?",
        options: ["HTML", "CSS", "JS", "Python"],
        answer: "CSS"
    },
    {
        question: "Which is a JavaScript data type?",
        options: ["Number", "Color", "Style", "Page"],
        answer: "Number"
    },
    {
        question: "What does HTML stand for?",
        options: ["Hyper Text Markup Language", "High Text Machine Language", "Home Tool Markup Language", "None"],
        answer: "Hyper Text Markup Language"
    },
    {
        question: "Which symbol is used for single-line comments in JS?",
        options: ["<!-- -->", "//", "**", "##"],
        answer: "//"
    },
    {
        question: "Which method selects an element by ID?",
        options: ["getElementById()", "queryAll()", "getClass()", "selectId()"],
        answer: "getElementById()"
    },
    {
        question: "Which keyword declares a variable?",
        options: ["var", "int", "string", "define"],
        answer: "var"
    },
    {
        question: "Which tag creates a button?",
        options: ["div", "p", "button", "h1"],
        answer: "button"
    },
    {
        question: "Which method shows a popup message?",
        options: ["prompt()", "alert()", "write()", "log()"],
        answer: "alert()"
    },
    {
        question: "Which operator checks strict equality?",
        options: ["=", "==", "===", "!="],
        answer: "==="
    }
];

// DOM elements
let ques = document.getElementById("Ques");
let questionNo = document.getElementById("Q");
let nextBtn = document.getElementById("nxtbtn");

let options = [
    document.getElementById("opt0"),
    document.getElementById("opt1"),
    document.getElementById("opt2"),
    document.getElementById("opt3")
];

let selectedQuestions = [];
let currentIndex = 0;
let score = 0;
let selectedAnswer = "";

// Select 5 random questions
function startQuiz() {

    selectedQuestions = [...questions]
        .sort(() => Math.random() - 0.5)
        .slice(0, 5);

    currentIndex = 0;
    score = 0;

    showQuestion();
}

// Display question and options
function showQuestion() {

    let currentQuestion = selectedQuestions[currentIndex];

    ques.innerText = currentQuestion.question;

    questionNo.innerText = `Question ${currentIndex + 1} of 5`;

    selectedAnswer = "";

    currentQuestion.options.forEach((option, index) => {
        options[index].innerText = option;
        options[index].style.backgroundColor = "aliceblue";
    });
}

// Select an option
options.forEach((option) => {

    option.addEventListener("click", function() {

        selectedAnswer = this.innerText;

        options.forEach((opt) => {
            opt.style.backgroundColor = "aliceblue";
        });

        this.style.backgroundColor = "#cd7def";

    });

});

// Next button
nextBtn.addEventListener("click", function() {

    if (selectedAnswer === "") {
        alert("Please select an answer!");
        return;
    }

    let currentQuestion = selectedQuestions[currentIndex];

    if (selectedAnswer === currentQuestion.answer) {
        score++;
    }

    currentIndex++;

    if (currentIndex < 5) {
        showQuestion();
    } else {
        alert(`Quiz completed! Your score is ${score}/5`);

        ques.innerText = "Quiz Completed!";
        questionNo.innerText = `Your score: ${score}/5`;

        options.forEach((option) => {
            option.innerText = "";
        });

        nextBtn.innerText = "Restart";
        nextBtn.style.width = "70px"
        nextBtn.onclick = function() {
            nextBtn.innerText = "Next";
            startQuiz();
        };
    }

});

// Start quiz
startQuiz();
