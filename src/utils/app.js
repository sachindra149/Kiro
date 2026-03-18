class QuestionnaireApp {
    constructor() {
        this.currentQuestionIndex = 0;
        this.answers = new Map(); // Store user answers
        this.totalQuestions = questions.length;
        
        this.initializeElements();
        this.bindEvents();
        this.displayQuestion();
        this.updateProgress();
    }

    initializeElements() {
        this.questionText = document.getElementById('questionText');
        this.answersContainer = document.getElementById('answersContainer');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.submitBtn = document.getElementById('submitBtn');
        this.currentQuestionSpan = document.getElementById('currentQuestion');
        this.totalQuestionsSpan = document.getElementById('totalQuestions');
        this.progressFill = document.getElementById('progressFill');
        this.results = document.getElementById('results');
        this.summaryStats = document.getElementById('summaryStats');
        this.reviewBtn = document.getElementById('reviewBtn');
        
        this.totalQuestionsSpan.textContent = this.totalQuestions;
    }

    bindEvents() {
        this.prevBtn.addEventListener('click', () => this.previousQuestion());
        this.nextBtn.addEventListener('click', () => this.nextQuestion());
        this.submitBtn.addEventListener('click', () => this.submitSurvey());
        this.reviewBtn.addEventListener('click', () => this.reviewAnswers());
    }

    displayQuestion() {
        const question = questions[this.currentQuestionIndex];
        this.questionText.textContent = question.text;
        
        // Clear previous answers
        this.answersContainer.innerHTML = '';
        
        // Create radio buttons for each option
        question.options.forEach((option, index) => {
            const answerDiv = document.createElement('div');
            answerDiv.className = 'answer-option';
            
            const radio = document.createElement('input');
            radio.type = 'radio';
            radio.name = `question_${question.id}`;
            radio.value = option;
            radio.id = `q${question.id}_option${index}`;
            
            const label = document.createElement('label');
            label.htmlFor = radio.id;
            label.textContent = option;
            
            // Check if this option was previously selected
            if (this.answers.get(question.id) === option) {
                radio.checked = true;
                answerDiv.classList.add('selected');
            }
            
            // Add event listener for selection
            radio.addEventListener('change', () => {
                this.selectAnswer(question.id, option);
                this.updateAnswerStyles();
            });
            
            answerDiv.appendChild(radio);
            answerDiv.appendChild(label);
            this.answersContainer.appendChild(answerDiv);
        });
        
        this.updateAnswerStyles();
    }

    selectAnswer(questionId, answer) {
        this.answers.set(questionId, answer);
        this.updateNavigationButtons();
    }

    updateAnswerStyles() {
        const answerOptions = document.querySelectorAll('.answer-option');
        answerOptions.forEach(option => {
            const radio = option.querySelector('input[type="radio"]');
            if (radio.checked) {
                option.classList.add('selected');
            } else {
                option.classList.remove('selected');
            }
        });
    }

    updateProgress() {
        const progress = ((this.currentQuestionIndex + 1) / this.totalQuestions) * 100;
        this.progressFill.style.width = `${progress}%`;
        this.currentQuestionSpan.textContent = this.currentQuestionIndex + 1;
    }

    updateNavigationButtons() {
        // Update Previous button
        this.prevBtn.disabled = this.currentQuestionIndex === 0;
        
        // Update Next/Submit buttons
        if (this.currentQuestionIndex === this.totalQuestions - 1) {
            this.nextBtn.style.display = 'none';
            this.submitBtn.style.display = 'inline-block';
        } else {
            this.nextBtn.style.display = 'inline-block';
            this.submitBtn.style.display = 'none';
        }
    }

    previousQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.displayQuestion();
            this.updateProgress();
            this.updateNavigationButtons();
        }
    }

    nextQuestion() {
        if (this.currentQuestionIndex < this.totalQuestions - 1) {
            this.currentQuestionIndex++;
            this.displayQuestion();
            this.updateProgress();
            this.updateNavigationButtons();
        }
    }

    submitSurvey() {
        const answeredQuestions = this.answers.size;
        const unansweredQuestions = this.totalQuestions - answeredQuestions;
        
        if (unansweredQuestions > 0) {
            const confirmSubmit = confirm(
                `You have ${unansweredQuestions} unanswered questions. ` +
                `Are you sure you want to submit the survey?`
            );
            if (!confirmSubmit) {
                return;
            }
        }
        
        this.showResults();
    }

    showResults() {
        document.querySelector('main').style.display = 'none';
        document.querySelector('header').style.display = 'none';
        this.results.style.display = 'block';
        
        const answeredCount = this.answers.size;
        const completionRate = ((answeredCount / this.totalQuestions) * 100).toFixed(1);
        
        this.summaryStats.innerHTML = `
            <h3>Survey Statistics</h3>
            <p><strong>Total Questions:</strong> ${this.totalQuestions}</p>
            <p><strong>Questions Answered:</strong> ${answeredCount}</p>
            <p><strong>Completion Rate:</strong> ${completionRate}%</p>
            <p><strong>Questions Skipped:</strong> ${this.totalQuestions - answeredCount}</p>
        `;
    }

    reviewAnswers() {
        // Reset to first question for review
        this.currentQuestionIndex = 0;
        document.querySelector('main').style.display = 'block';
        document.querySelector('header').style.display = 'block';
        this.results.style.display = 'none';
        
        this.displayQuestion();
        this.updateProgress();
        this.updateNavigationButtons();
    }

    // Method to export answers (useful for data collection)
    exportAnswers() {
        const exportData = {
            timestamp: new Date().toISOString(),
            totalQuestions: this.totalQuestions,
            answeredQuestions: this.answers.size,
            answers: Object.fromEntries(this.answers)
        };
        
        return JSON.stringify(exportData, null, 2);
    }
}

// Initialize the application when the page loads
document.addEventListener('DOMContentLoaded', () => {
    window.questionnaireApp = new QuestionnaireApp();
});

// Add keyboard navigation
document.addEventListener('keydown', (e) => {
    if (!window.questionnaireApp) return;
    
    switch(e.key) {
        case 'ArrowLeft':
            if (!window.questionnaireApp.prevBtn.disabled) {
                window.questionnaireApp.previousQuestion();
            }
            break;
        case 'ArrowRight':
            if (window.questionnaireApp.currentQuestionIndex < window.questionnaireApp.totalQuestions - 1) {
                window.questionnaireApp.nextQuestion();
            }
            break;
        case '1':
        case '2':
        case '3':
        case '4':
            const optionIndex = parseInt(e.key) - 1;
            const radios = document.querySelectorAll('input[type="radio"]');
            if (radios[optionIndex]) {
                radios[optionIndex].click();
            }
            break;
    }
});