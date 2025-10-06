document.addEventListener('DOMContentLoaded', () => {

    // --- 1. Quiz Data Structure (Now with 10 JS Questions) ---
    const quizData = {
        'html-css': [
            {
                question: "Which CSS property is used to change the background color of an element?",
                options: ["color", "bgcolor", "background-color", "style"],
                answer: "background-color"
            },
            {
                question: "What does the 'A' stand for in HTML?",
                options: ["Application", "Architecture", "Area", "None of the above"],
                answer: "None of the above"
            }
        ],
        'javascript': [
            {
                question: "1/10: What is the primary purpose of the 'use strict' directive?",
                options: ["To enforce modern JavaScript standards and strict error handling.", "To make code run faster.", "To enable asynchronous operations.", "To define block scope."],
                answer: "To enforce modern JavaScript standards and strict error handling."
            },
            {
                question: "2/10: Which keyword is used to declare a variable that cannot be reassigned?",
                options: ["var", "let", "const", "static"],
                answer: "const"
            },
            {
                question: "3/10: What will 'typeof []' return in JavaScript?",
                options: ["array", "object", "undefined", "null"],
                answer: "object"
            },
            {
                question: "4/10: Which method is used to remove the last element from an array and return that element?",
                options: ["slice()", "shift()", "pop()", "splice()"],
                answer: "pop()"
            },
            {
                question: "5/10: What is the correct way to write an IF statement in JavaScript?",
                options: ["if (i == 5)", "if i == 5 then", "if i = 5", "if i = 5 then"],
                answer: "if (i == 5)"
            },
            {
                question: "6/10: What is closure in JavaScript?",
                options: ["A way to close a program.", "An object that stores the final output of a function.", "A function bundled with its lexical scope.", "A method for securely hashing data."],
                answer: "A function bundled with its lexical scope."
            },
            {
                question: "7/10: How do you declare an asynchronous function?",
                options: ["function async myFunc()", "async function myFunc()", "function promise myFunc()", "function myFunc() async"],
                answer: "async function myFunc()"
            },
            {
                question: "8/10: Which operator checks for both value and type equality?",
                options: ["==", "===", "!=", "!=="],
                answer: "==="
            },
            {
                question: "9/10: What does the 'DOM' stand for?",
                options: ["Data Object Model", "Document Output Module", "Document Object Model", "Design Order Management"],
                answer: "Document Object Model"
            },
            {
                question: "10/10: What is 'NaN' typically the result of?",
                options: ["Dividing by zero.", "An attempt to convert a string to a number that failed.", "Accessing an undefined variable.", "A network error."],
                answer: "An attempt to convert a string to a number that failed."
            }
        ],
        'nodejs': [
            {
                question: "Node.js is built on which JavaScript engine?",
                options: ["SpiderMonkey", "V8", "Rhino", "Chakra"],
                answer: "V8"
            }
        ],
        'react': [
            {
                question: "In React, what is JSX?",
                options: ["A new form of JavaScript", "A JavaScript syntax extension for writing HTML-like code", "A CSS preprocessor", "A state management tool"],
                answer: "A JavaScript syntax extension for writing HTML-like code"
            }
        ]
    };

    // --- 2. Quiz State Variables ---
    let currentQuiz = [];
    let currentQuestionIndex = 0;
    let score = 0;
    let selectedOption = null;

    // --- 3. DOM Elements ---
    const modal = document.getElementById('quiz-modal');
    const quizTitle = document.getElementById('quiz-title');
    const questionArea = document.getElementById('quiz-question-area');
    const resultMessage = document.getElementById('quiz-result');
    const submitBtn = document.getElementById('submit-answer-btn');
    const nextBtn = document.getElementById('next-question-btn');
    const finishBtn = document.getElementById('finish-quiz-btn');
    const closeBtn = document.querySelector('.close-btn');
    const startQuizButtons = document.querySelectorAll('.start-quiz-btn');


    // --- 4. Event Listeners (Unchanged) ---
    startQuizButtons.forEach(button => {
        button.addEventListener('click', (event) => {
            const courseId = event.target.closest('.course-list-item').dataset.courseId;
            const courseTitle = event.target.closest('.course-list-item').querySelector('h3').textContent;
            
            initializeQuiz(courseId, courseTitle);
            modal.style.display = 'block';
        });
    });

    closeBtn.addEventListener('click', closeModal);
    window.addEventListener('click', (event) => {
        if (event.target === modal) {
            closeModal();
        }
    });

    submitBtn.addEventListener('click', handleSubmit);
    nextBtn.addEventListener('click', handleNextQuestion);
    finishBtn.addEventListener('click', closeModal); 


    // --- 5. Core Quiz Logic Functions ---

    function initializeQuiz(courseId, title) {
        // Simple shuffle for a better experience
        const unshuffledQuiz = quizData[courseId] || [];
        currentQuiz = unshuffledQuiz.slice().sort(() => Math.random() - 0.5); 

        currentQuestionIndex = 0;
        score = 0;
        quizTitle.textContent = `${title} - Quick Assessment`;
        
        loadQuestion();
    }

    function loadQuestion() {
        if (currentQuestionIndex >= currentQuiz.length) {
            showFinalResults();
            return;
        }

        const q = currentQuiz[currentQuestionIndex];
        selectedOption = null;
        resultMessage.textContent = '';
        resultMessage.classList.remove('correct-text', 'wrong-text');
        
        // Control button visibility
        submitBtn.style.display = 'block';
        nextBtn.style.display = 'none';
        finishBtn.style.display = 'none';

        // Display question number accurately
        let html = `<p class="question-text"><strong>Q${currentQuestionIndex + 1} of ${currentQuiz.length}:</strong> ${q.question.replace(/^\d\/\d{1,2}:\s/, '')}</p>`;
        
        q.options.forEach((option) => {
            html += `<div class="quiz-option" data-answer="${option}">${option}</div>`;
        });
        
        questionArea.innerHTML = html;

        // Add selection listener
        document.querySelectorAll('.quiz-option').forEach(optionDiv => {
            optionDiv.addEventListener('click', handleOptionSelect);
        });
    }

    function handleOptionSelect(event) {
        if (submitBtn.style.display === 'block') {
            document.querySelectorAll('.quiz-option').forEach(div => {
                div.classList.remove('selected');
            });

            event.target.classList.add('selected');
            selectedOption = event.target.dataset.answer;
        }
    }

    function handleSubmit() {
        if (!selectedOption) {
            alert("Please select an answer before submitting.");
            return;
        }

        const q = currentQuiz[currentQuestionIndex];
        const isCorrect = selectedOption === q.answer;

        // --- Visual Feedback ---
        document.querySelectorAll('.quiz-option').forEach(optionDiv => {
            optionDiv.removeEventListener('click', handleOptionSelect); 
            
            if (optionDiv.dataset.answer === q.answer) {
                optionDiv.classList.add('correct');
            } else if (optionDiv.dataset.answer === selectedOption) {
                optionDiv.classList.add('wrong');
            }
        });

        // --- Score and Message Update ---
        if (isCorrect) {
            score++;
            resultMessage.textContent = "✅ Correct! Great job.";
            resultMessage.classList.add('correct-text');
        } else {
            resultMessage.textContent = `❌ Incorrect. The right answer was: ${q.answer}`;
            resultMessage.classList.add('wrong-text');
        }

        submitBtn.style.display = 'none';
        
        // --- Navigation Control ---
        if (currentQuestionIndex < currentQuiz.length - 1) {
            nextBtn.style.display = 'block';
        } else {
            finishBtn.style.display = 'block';
        }
    }

    function handleNextQuestion() {
        currentQuestionIndex++;
        loadQuestion();
    }

    // --- NEW FUNCTION: Calculate and display accuracy ---
    function showFinalResults() {
        const totalQuestions = currentQuiz.length;
        const accuracy = totalQuestions > 0 ? ((score / totalQuestions) * 100).toFixed(1) : 0;
        const passed = score >= totalQuestions * 0.7; // 70% threshold

        let feedbackText = '';
        if (passed) {
            feedbackText = 'Congratulations! You demonstrated strong knowledge. You are ready to enroll.';
        } else if (accuracy >= 50) {
             feedbackText = 'Good effort! You have a decent foundation. The course will help you master the rest.';
        } else {
            feedbackText = 'You have a great opportunity to learn! This course starts right at the basics.';
        }

        questionArea.innerHTML = `
            <div style="text-align: center;">
                <h3 style="color: var(--blue-dark); margin-bottom: 10px;">Quiz Complete!</h3>
                <p style="font-size: 2rem; margin: 20px 0; color: ${passed ? 'var(--success-color)' : 'var(--error-color)'};">
                    Accuracy: <strong>${accuracy}%</strong>
                </p>
                <p style="font-size: 1.2rem;">Score: ${score} out of ${totalQuestions}</p>
                <p style="margin-top: 15px;">${feedbackText}</p>
            </div>
        `;
        
        resultMessage.textContent = `Final Accuracy: ${accuracy}%`;
        resultMessage.classList.add(passed ? 'correct-text' : 'wrong-text');
        nextBtn.style.display = 'none';
        submitBtn.style.display = 'none';
        finishBtn.style.display = 'block';
    }

    function closeModal() {
        modal.style.display = 'none';
    }
});