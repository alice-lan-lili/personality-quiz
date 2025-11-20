// Quiz Questions
const questions = [
    {
        question: "How do you prefer to spend your weekend?",
        answers: [
            { text: "Cozy at home with a good book or show", flavors: { taro: 3, matcha: 1, milkTea: 1 } },
            { text: "Out exploring new places and adventures", flavors: { thaiTea: 3, fruitTea: 2, greenTea: 1 } },
            { text: "Socializing with friends at cafes or events", flavors: { strawberryMilk: 3, fruitTea: 2, milkTea: 1 } },
            { text: "Balancing relaxation and productivity", flavors: { matcha: 3, greenTea: 2, milkTea: 1 } }
        ]
    },
    {
        question: "When making decisions, you tend to:",
        answers: [
            { text: "Go with your gut instinct", flavors: { thaiTea: 3, fruitTea: 2, strawberryMilk: 1 } },
            { text: "Analyze all options carefully", flavors: { matcha: 3, greenTea: 2, milkTea: 1 } },
            { text: "Ask friends for their opinions", flavors: { strawberryMilk: 3, fruitTea: 2, milkTea: 1 } },
            { text: "Take your time and consider pros/cons", flavors: { taro: 2, matcha: 2, greenTea: 2 } }
        ]
    },
    {
        question: "Your ideal social setting is:",
        answers: [
            { text: "One-on-one deep conversations", flavors: { taro: 3, matcha: 2, greenTea: 1 } },
            { text: "Small group of close friends", flavors: { milkTea: 3, matcha: 2, strawberryMilk: 1 } },
            { text: "Large gatherings and parties", flavors: { fruitTea: 3, thaiTea: 2, strawberryMilk: 2 } },
            { text: "Flexible - depends on the mood", flavors: { greenTea: 3, matcha: 2, fruitTea: 1 } }
        ]
    },
    {
        question: "Your morning routine typically involves:",
        answers: [
            { text: "Slow start, savoring quiet moments", flavors: { taro: 3, matcha: 2, milkTea: 1 } },
            { text: "Quick and efficient, ready to tackle the day", flavors: { thaiTea: 3, greenTea: 2, fruitTea: 1 } },
            { text: "Social check-ins and catching up", flavors: { strawberryMilk: 3, fruitTea: 2, milkTea: 1 } },
            { text: "A mix of structure and spontaneity", flavors: { matcha: 3, greenTea: 2, milkTea: 1 } }
        ]
    },
    {
        question: "When you're stressed, you:",
        answers: [
            { text: "Retreat to find peace and calm", flavors: { taro: 3, matcha: 2, greenTea: 1 } },
            { text: "Channel it into focused productivity", flavors: { matcha: 3, greenTea: 2, milkTea: 1 } },
            { text: "Talk it out with others", flavors: { strawberryMilk: 3, fruitTea: 2, milkTea: 1 } },
            { text: "Balance self-care with action", flavors: { greenTea: 3, matcha: 2, fruitTea: 1 } }
        ]
    },
    {
        question: "You're drawn to:",
        answers: [
            { text: "Soft, muted, and calming tones", flavors: { taro: 3, matcha: 2, milkTea: 1 } },
            { text: "Bold, vibrant, and energetic colors", flavors: { thaiTea: 3, fruitTea: 2, strawberryMilk: 1 } },
            { text: "Warm, inviting, and friendly vibes", flavors: { strawberryMilk: 3, milkTea: 2, fruitTea: 1 } },
            { text: "Balanced mix of classic and modern", flavors: { matcha: 3, greenTea: 2, milkTea: 1 } }
        ]
    },
    {
        question: "Your comfort zone is:",
        answers: [
            { text: "Familiar routines and trusted favorites", flavors: { taro: 3, milkTea: 2, matcha: 1 } },
            { text: "Always trying something new", flavors: { thaiTea: 3, fruitTea: 2, greenTea: 1 } },
            { text: "Mix of tried-and-true with occasional surprises", flavors: { strawberryMilk: 2, fruitTea: 2, matcha: 2 } },
            { text: "Adaptable to whatever comes your way", flavors: { greenTea: 3, matcha: 2, fruitTea: 1 } }
        ]
    },
    {
        question: "Your energy pattern is:",
        answers: [
            { text: "Steady and consistent", flavors: { milkTea: 3, taro: 2, matcha: 1 } },
            { text: "High energy, always on the go", flavors: { thaiTea: 3, fruitTea: 2, greenTea: 1 } },
            { text: "Peaks during social interactions", flavors: { strawberryMilk: 3, fruitTea: 2, milkTea: 1 } },
            { text: "Varies but generally balanced", flavors: { greenTea: 3, matcha: 2, milkTea: 1 } }
        ]
    }
];

// Boba Flavor Information
const flavors = {
    taro: {
        name: "Taro",
        emoji: "💜",
        description: "You're a Taro! Like this comforting purple root, you value peace, introspection, and familiar comforts. You prefer cozy environments and deep connections over large crowds. Your calm and steady nature makes you a reliable friend who others turn to for comfort and wisdom."
    },
    matcha: {
        name: "Matcha",
        emoji: "🟢",
        description: "You're Matcha! Balanced and thoughtful, you appreciate tradition while staying open to new experiences. You have a refined taste and approach life with mindfulness and intention. Your ability to find harmony in different situations makes you a natural mediator and thoughtful companion."
    },
    milkTea: {
        name: "Milk Tea",
        emoji: "🤎",
        description: "You're Classic Milk Tea! Reliable, steady, and timeless, you're the friend everyone can count on. You value consistency and comfort, and you bring a sense of stability to any situation. Your warm and approachable nature makes you a favorite among those who appreciate the simple pleasures in life."
    },
    thaiTea: {
        name: "Thai Tea",
        emoji: "🧡",
        description: "You're Thai Tea! Bold, adventurous, and full of energy, you're always ready for the next adventure. You thrive on excitement and aren't afraid to stand out from the crowd. Your vibrant personality and zest for life inspire others to step out of their comfort zones and embrace new experiences."
    },
    strawberryMilk: {
        name: "Strawberry Milk",
        emoji: "🍓",
        description: "You're Strawberry Milk! Sweet, social, and warm-hearted, you light up any room you enter. You're naturally friendly and love connecting with others. Your optimistic outlook and caring nature make you the friend everyone wants to have around. You bring joy and warmth wherever you go."
    },
    fruitTea: {
        name: "Fruit Tea",
        emoji: "🍊",
        description: "You're Fruit Tea! Fresh, vibrant, and outgoing, you're always up for trying something new. You have an infectious energy that draws people in, and you love being in the center of social activities. Your dynamic personality and zest for life make every day feel like an adventure."
    },
    greenTea: {
        name: "Green Tea",
        emoji: "🍵",
        description: "You're Green Tea! Refreshing, adaptable, and balanced, you go with the flow while staying true to yourself. You're comfortable in any setting and can easily adapt to different situations. Your calm presence and flexible nature make you a great companion for any occasion, whether it's a quiet moment or a lively gathering."
    }
};

// Quiz State
let currentQuestion = 0;
let answers = [];
let scores = {
    taro: 0,
    matcha: 0,
    milkTea: 0,
    thaiTea: 0,
    strawberryMilk: 0,
    fruitTea: 0,
    greenTea: 0
};

// DOM Elements
const landingPage = document.getElementById('landing-page');
const quizPage = document.getElementById('quiz-page');
const resultsPage = document.getElementById('results-page');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const progressFill = document.getElementById('progress-fill');
const currentQuestionSpan = document.getElementById('current-question');
const totalQuestionsSpan = document.getElementById('total-questions');
const retakeBtn = document.getElementById('retake-btn');
const shareBtn = document.getElementById('share-btn');

// Initialize
totalQuestionsSpan.textContent = questions.length;

// Event Listeners
startBtn.addEventListener('click', startQuiz);
nextBtn.addEventListener('click', nextQuestion);
retakeBtn.addEventListener('click', retakeQuiz);
shareBtn.addEventListener('click', shareResults);

function startQuiz() {
    landingPage.classList.remove('active');
    quizPage.classList.add('active');
    currentQuestion = 0;
    answers = [];
    scores = {
        taro: 0,
        matcha: 0,
        milkTea: 0,
        thaiTea: 0,
        strawberryMilk: 0,
        fruitTea: 0,
        greenTea: 0
    };
    displayQuestion();
}

function displayQuestion() {
    const question = questions[currentQuestion];
    questionText.textContent = question.question;
    answersContainer.innerHTML = '';
    
    // Update progress
    const progress = ((currentQuestion + 1) / questions.length) * 100;
    progressFill.style.width = progress + '%';
    currentQuestionSpan.textContent = currentQuestion + 1;
    
    // Create answer options
    question.answers.forEach((answer, index) => {
        const answerDiv = document.createElement('div');
        answerDiv.className = 'answer-option';
        
        const radio = document.createElement('input');
        radio.type = 'radio';
        radio.name = 'answer';
        radio.id = `answer-${index}`;
        radio.value = index;
        
        const label = document.createElement('label');
        label.htmlFor = `answer-${index}`;
        label.textContent = answer.text;
        
        answerDiv.appendChild(radio);
        answerDiv.appendChild(label);
        
        answerDiv.addEventListener('click', () => {
            // Remove previous selection
            document.querySelectorAll('.answer-option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // Select this answer
            answerDiv.classList.add('selected');
            radio.checked = true;
            nextBtn.disabled = false;
        });
        
        answersContainer.appendChild(answerDiv);
    });
    
    nextBtn.disabled = true;
}

function nextQuestion() {
    const selectedAnswer = document.querySelector('input[name="answer"]:checked');
    if (!selectedAnswer) return;
    
    const answerIndex = parseInt(selectedAnswer.value);
    const selectedAnswerData = questions[currentQuestion].answers[answerIndex];
    
    // Add to scores
    Object.keys(selectedAnswerData.flavors).forEach(flavor => {
        scores[flavor] += selectedAnswerData.flavors[flavor];
    });
    
    answers.push(answerIndex);
    currentQuestion++;
    
    if (currentQuestion < questions.length) {
        displayQuestion();
    } else {
        showResults();
    }
}

function showResults() {
    quizPage.classList.remove('active');
    resultsPage.classList.add('active');
    
    // Find the flavor with the highest score
    let maxScore = 0;
    let winningFlavor = 'milkTea'; // default fallback
    
    Object.keys(scores).forEach(flavor => {
        if (scores[flavor] > maxScore) {
            maxScore = scores[flavor];
            winningFlavor = flavor;
        }
    });
    
    // Display results
    const flavor = flavors[winningFlavor];
    document.getElementById('flavor-emoji').textContent = flavor.emoji;
    document.getElementById('flavor-name').textContent = flavor.name;
    document.getElementById('flavor-description').textContent = flavor.description;
}

function retakeQuiz() {
    resultsPage.classList.remove('active');
    landingPage.classList.add('active');
}

function shareResults() {
    const flavorName = document.getElementById('flavor-name').textContent;
    const shareText = `I got ${flavorName} on the "What Boba Flavor Are You?" quiz! 🧋\n\nTake the quiz: ${window.location.href}`;
    
    if (navigator.share) {
        navigator.share({
            title: 'What Boba Flavor Are You?',
            text: shareText,
            url: window.location.href
        }).catch(err => {
            console.log('Error sharing:', err);
            copyToClipboard(shareText);
        });
    } else {
        copyToClipboard(shareText);
    }
}

function copyToClipboard(text) {
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            alert('Results copied to clipboard!');
        });
    } else {
        // Fallback for older browsers
        const textarea = document.createElement('textarea');
        textarea.value = text;
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand('copy');
        document.body.removeChild(textarea);
        alert('Results copied to clipboard!');
    }
}


