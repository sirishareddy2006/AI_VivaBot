
// ==========================================
// AI VIVABOT - BASIC VIVA CHATBOT
// ==========================================


// 1. QUESTIONS FOR EACH SUBJECT

const questions = {

    Java: [
        {
            question: "What is Java?",
            keywords: ["programming language", "object oriented"],
            answer: "Java is a high-level, object-oriented programming language."
        },
        {
            question: "What is a class in Java?",
            keywords: ["blueprint", "objects"],
            answer: "A class is a blueprint used to create objects."
        },
        {
            question: "What is an object?",
            keywords: ["instance", "class"],
            answer: "An object is an instance of a class."
        },
        {
            question: "What is inheritance?",
            keywords: ["parent", "child", "class"],
            answer: "Inheritance allows one class to acquire properties of another class."
        },
        {
            question: "What is JVM?",
            keywords: ["java virtual machine", "bytecode"],
            answer: "JVM stands for Java Virtual Machine. It executes Java bytecode."
        }
    ],

    Python: [
        {
            question: "What is Python?",
            keywords: ["programming language", "high level"],
            answer: "Python is a high-level, interpreted programming language."
        },
        {
            question: "What is a variable?",
            keywords: ["store", "data", "value"],
            answer: "A variable is a name used to store a value."
        },
        {
            question: "What is a list?",
            keywords: ["collection", "elements", "mutable"],
            answer: "A list is an ordered, mutable collection of elements."
        },
        {
            question: "What is a function?",
            keywords: ["block", "code", "reusable"],
            answer: "A function is a reusable block of code."
        },
        {
            question: "What is a loop?",
            keywords: ["repeat", "iteration"],
            answer: "A loop repeats a block of code."
        }
    ],

    DBMS: [
        {
            question: "What is DBMS?",
            keywords: ["database", "management system"],
            answer: "DBMS stands for Database Management System."
        },
        {
            question: "What is a primary key?",
            keywords: ["unique", "record"],
            answer: "A primary key uniquely identifies each record in a table."
        },
        {
            question: "What is SQL?",
            keywords: ["structured query language", "database"],
            answer: "SQL stands for Structured Query Language."
        },
        {
            question: "What is normalization?",
            keywords: ["redundancy", "data", "tables"],
            answer: "Normalization organizes data to reduce redundancy."
        },
        {
            question: "What is a foreign key?",
            keywords: ["relationship", "table", "primary key"],
            answer: "A foreign key connects tables by referring to a key in another table."
        }
    ],

    "Operating Systems": [
        {
            question: "What is an operating system?",
            keywords: ["software", "hardware", "resources"],
            answer: "An operating system manages computer hardware and software resources."
        },
        {
            question: "What is a process?",
            keywords: ["program", "execution"],
            answer: "A process is a program in execution."
        },
        {
            question: "What is multitasking?",
            keywords: ["multiple", "tasks", "simultaneously"],
            answer: "Multitasking allows multiple tasks to run seemingly at the same time."
        },
        {
            question: "What is deadlock?",
            keywords: ["waiting", "resources", "processes"],
            answer: "Deadlock occurs when processes wait indefinitely for resources held by each other."
        },
        {
            question: "What is RAM?",
            keywords: ["random access memory", "temporary"],
            answer: "RAM stands for Random Access Memory."
        }
    ]

};


// 2. SESSION VARIABLES

let selectedQuestions = [];
let currentQuestion = 0;
let score = 0;
let totalMarks = 0;
let waitingForNext = false;
let vivaCompleted = false;


// 3. HTML ELEMENTS

const subjectSelect = document.getElementById("subject");
const chatContainer = document.getElementById("chat-container");
const chatBox = document.getElementById("chat-box");
const userInput = document.getElementById("user-input");

const progressText = document.getElementById("progress-text");
const progressFill = document.getElementById("progress-fill");


// 4. DISPLAY CHAT MESSAGES

function addMessage(message, sender) {

    const messageDiv = document.createElement("div");

    messageDiv.classList.add("message");

    if (sender === "bot") {
        messageDiv.classList.add("bot-message");
    } else {
        messageDiv.classList.add("user-message");
    }

    messageDiv.textContent = message;

    chatBox.appendChild(messageDiv);

    chatBox.scrollTop = chatBox.scrollHeight;
}


// 5. UPDATE PROGRESS BAR

function updateProgress() {

    if (!progressText || !progressFill) {
        return;
    }

    const completed = currentQuestion;

    progressText.textContent =
        "Questions Completed: " +
        completed + " of " +
        selectedQuestions.length;

    const percentage =
        (completed / selectedQuestions.length) * 100;

    progressFill.style.width = percentage + "%";
}


// 6. START VIVA

function startViva() {

    const subject = subjectSelect.value;

    if (subject === "") {
        alert("Please select a subject first!");
        return;
    }

    selectedQuestions = questions[subject];

    currentQuestion = 0;
    score = 0;
    totalMarks = selectedQuestions.length * 2;

    waitingForNext = false;
    vivaCompleted = false;

    chatBox.innerHTML = "";

    chatContainer.style.display = "block";

    userInput.disabled = false;
    userInput.value = "";

    updateProgress();

    addMessage(
        "Welcome to your " + subject +
        " Viva! Let's begin your practice.",
        "bot"
    );

    askQuestion();

    userInput.focus();
}


// 7. ASK QUESTION

function askQuestion() {

    if (currentQuestion < selectedQuestions.length) {

        waitingForNext = false;

        userInput.disabled = false;

        updateProgress();

        const current = selectedQuestions[currentQuestion];

        addMessage(
            "Question " + (currentQuestion + 1) +
            " of " + selectedQuestions.length +
            ": " + current.question,
            "bot"
        );

        userInput.focus();

    } else {

        showResult();

    }
}


// 8. CHECK STUDENT ANSWER

function sendAnswer() {

    if (vivaCompleted) {
        return;
    }

    if (waitingForNext) {
        return;
    }

    const answer = userInput.value.trim();

    if (answer === "") {
        alert("Please type your answer!");
        return;
    }

    if (currentQuestion >= selectedQuestions.length) {
        return;
    }

    addMessage(answer, "user");

    const current = selectedQuestions[currentQuestion];

    const lowerAnswer = answer.toLowerCase();

    const matchedKeywords = current.keywords.filter(keyword =>
        lowerAnswer.includes(keyword.toLowerCase())
    ).length;

    // MARK ALLOCATION

    if (matchedKeywords >= 2) {

        score += 2;

        addMessage(
            "Excellent! Your answer is correct. You got 2 marks.",
            "bot"
        );

    } else if (matchedKeywords === 1) {

        score += 1;

        addMessage(
            "Partially correct! You got 1 mark.",
            "bot"
        );

    } else {

        addMessage(
            "Your answer needs improvement. You got 0 marks.",
            "bot"
        );

    }

    // SHOW EXPECTED ANSWER

    addMessage(
        "Expected Answer: " + current.answer,
        "bot"
    );

    userInput.value = "";

    currentQuestion++;

    waitingForNext = true;

    userInput.disabled = true;

    updateProgress();

    // NEXT QUESTION BUTTON

    const nextButton = document.createElement("button");

    nextButton.textContent =
        currentQuestion < selectedQuestions.length
        ? "Next Question →"
        : "View Final Result";

    nextButton.className = "start-btn";

    nextButton.style.marginTop = "12px";

    nextButton.onclick = function() {

        nextButton.remove();

        if (currentQuestion < selectedQuestions.length) {

            askQuestion();

        } else {

            showResult();

        }

    };

    chatBox.appendChild(nextButton);

    chatBox.scrollTop = chatBox.scrollHeight;
}


// 9. DISPLAY FINAL RESULT

function showResult() {

    if (vivaCompleted) {
        return;
    }

    vivaCompleted = true;

    const percentage = Math.round(
        (score / totalMarks) * 100
    );

    let feedback;
    let status;

    if (percentage >= 80) {

        feedback = "Excellent performance! Keep it up!";
        status = "Excellent";

    } else if (percentage >= 50) {

        feedback = "Good effort! Keep practising!";
        status = "Good";

    } else {

        feedback = "Keep learning and try again!";
        status = "Needs Improvement";

    }

    userInput.disabled = true;

    updateProgress();

    // RESULT CARD

    const resultCard = document.createElement("div");

    resultCard.style.background = "#f0edff";
    resultCard.style.padding = "25px";
    resultCard.style.marginTop = "20px";
    resultCard.style.borderRadius = "18px";
    resultCard.style.textAlign = "center";
    resultCard.style.color = "#44358c";

    const heading = document.createElement("h2");
    heading.textContent = "🎉 Viva Completed!";

    const subheading = document.createElement("h3");
    subheading.textContent = "Your Performance";
    subheading.style.margin = "15px 0";

    const total = document.createElement("p");
    total.textContent = "Total Marks: " + totalMarks;

    const obtained = document.createElement("p");
    obtained.textContent = "Marks Obtained: " + score;

    const percentageText = document.createElement("h1");
    percentageText.textContent = percentage + "%";
    percentageText.style.fontSize = "40px";
    percentageText.style.margin = "15px";

    const statusText = document.createElement("h3");
    statusText.textContent = "Status: " + status;

    const feedbackText = document.createElement("p");
    feedbackText.textContent = feedback;
    feedbackText.style.margin = "15px 0";

    resultCard.appendChild(heading);
    resultCard.appendChild(subheading);
    resultCard.appendChild(total);
    resultCard.appendChild(obtained);
    resultCard.appendChild(percentageText);
    resultCard.appendChild(statusText);
    resultCard.appendChild(feedbackText);

    chatBox.appendChild(resultCard);


    // RESTART BUTTON

    const restartButton = document.createElement("button");

    restartButton.textContent = "Restart Viva";

    restartButton.className = "start-btn";

    restartButton.style.marginTop = "15px";

    restartButton.onclick = startViva;

    chatBox.appendChild(restartButton);

    chatBox.scrollTop = chatBox.scrollHeight;
}


// 10. ENTER KEY SUPPORT

userInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {

        event.preventDefault();

        sendAnswer();

    }

});
