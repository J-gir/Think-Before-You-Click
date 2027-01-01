
// THINK BEFORE YOU CLICK
// Cybersecurity Interactive Features

// Cybersecurity quiz questions
const questions = [
    {
        question: "What is phishing?",
        options: [
            "A computer programming language",
            "A method of tricking people into revealing information",
            "A type of antivirus",
            "A computer hardware device"
        ],
        answer: 1
    },
    {
        question: "Which password is the strongest?",
        options: [
            "123456",
            "password",
            "Jeff2026",
            "T!g3r#92Blue$River"
        ],
        answer: 3
    },
    {
        question: "What should you do when you receive a suspicious link?",
        options: [
            "Click immediately",
            "Share it with friends",
            "Avoid clicking and verify the sender",
            "Enter your password"
        ],
        answer: 2
    },
    {
        question: "What does HTTPS help provide?",
        options: [
            "Encrypted communication",
            "Free internet",
            "Unlimited storage",
            "Faster typing"
        ],
        answer: 0
    },
    {
        question: "What is two-factor authentication?",
        options: [
            "Using two computers",
            "Using two verification methods",
            "Having two passwords on paper",
            "Sharing your password"
        ],
        answer: 1
    }
];

let currentQuestion = 0;
let score = 0;

// Start the quiz
function startQuiz() {
    currentQuestion = 0;
    score = 0;
    showQuestion();
}

// Display questions
function showQuestion() {
    const questionBox = document.getElementById("quiz-question");
    const optionsBox = document.getElementById("quiz-options");
    const feedback = document.getElementById("quiz-feedback");
    const nextButton = document.getElementById("next-question");

    if (!questionBox || !optionsBox) return;

    const q = questions[currentQuestion];

    questionBox.textContent = q.question;
    optionsBox.innerHTML = "";
    feedback.textContent = "";
    nextButton.style.display = "none";

    q.options.forEach((option, index) => {
        const button = document.createElement("button");
        button.textContent = option;

        button.onclick = () => checkAnswer(index);

        optionsBox.appendChild(button);
    });
}

// Check answers
function checkAnswer(selected) {
    const q = questions[currentQuestion];
    const feedback = document.getElementById("quiz-feedback");

    if (selected === q.answer) {
        score++;
        feedback.textContent = "Correct! Well done.";
        feedback.style.color = "green";
    } else {
        feedback.textContent =
            "Incorrect. Correct answer: " + q.options[q.answer];
        feedback.style.color = "red";
    }

    document.querySelectorAll("#quiz-options button")
        .forEach(button => button.disabled = true);

    document.getElementById("next-question").style.display = "block";
}

// Move to next question
function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        document.getElementById("quiz-question").textContent =
            "Quiz completed!";

        document.getElementById("quiz-options").innerHTML = "";

        document.getElementById("quiz-feedback").textContent =
            "Your score: " + score + " out of " + questions.length;

        document.getElementById("next-question").style.display = "none";
    }
}

// Password strength checker
function checkPassword() {
    const password = document.getElementById("password-input");
    const feedback = document.getElementById("password-feedback");

    if (!password || !feedback) return;

    const value = password.value;
    let strength = 0;

    if (value.length >= 8) strength++;
    if (/[A-Z]/.test(value)) strength++;
    if (/[a-z]/.test(value)) strength++;
    if (/[0-9]/.test(value)) strength++;
    if (/[^A-Za-z0-9]/.test(value)) strength++;

    if (value.length === 0) {
        feedback.textContent = "";
    } else if (strength <= 2) {
        feedback.textContent = "Weak password";
        feedback.style.color = "red";
    } else if (strength <= 4) {
        feedback.textContent = "Medium password";
        feedback.style.color = "orange";
    } else {
        feedback.textContent = "Strong password!";
        feedback.style.color = "green";
    }
}

console.log("Think Before You Click website loaded successfully!");
