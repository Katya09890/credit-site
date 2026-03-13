function initQuiz() {
    const quizContent = document.getElementById('quiz-content');
    if (!quizContent) return;

    const questions = [
        {
            question: "Что означает термин «Кредит»?",
            options: [
                "Предоставление денег заемщику на определенных условиях",
                "Получение материальной помощи от государства",
                "Покупка товаров в рассрочку",
                "Безвозмездная передача средств"
            ],
            correct: 0
        },
        {
            question: "Какой вид кредита используется для приобретения автомобиля?",
            options: [
                "Потребительский кредит",
                "Автокредит",
                "Ипотечный кредит",
                "Кредитная карта"
            ],
            correct: 1
        },
        {
            question: "Что представляет собой эффективная процентная ставка?",
            options: [
                "Процент по кредиту, указанный в договоре",
                "Годовая инфляция",
                "Реальная стоимость кредита с учетом комиссий",
                "Льготная ставка для госслужащих"
            ],
            correct: 2
        },
        {
            question: "Чем опасно просрочить выплату по кредиту?",
            options: [
                "Увеличением стоимости товара",
                "Потерей работы",
                "Наказанием от правоохранительных органов",
                "Штрафами и ухудшением кредитной истории"
            ],
            correct: 3
        },
        {
            question: "Может ли банк потребовать дополнительное обеспечение по кредиту?",
            options: [
                "Только для юридических лиц",
                "Всегда, независимо от обстоятельств",
                "Никогда",
                "В некоторых случаях, например, при крупной сумме"
            ],
            correct: 3
        },
        {
            question: "Обязателен ли первоначальный взнос при покупке квартиры в ипотеку?",
            options: [
                "Да, всегда обязателен",
                "Нет, нигде не применяется",
                "Иногда необходим, зависит от программы банка",
                "Только для молодых семей"
            ],
            correct: 2
        },
        {
            question: "Какой документ подтверждает права собственности на недвижимость при ипотеке?",
            options: [
                "Договор купли-продажи",
                "Расписка продавца",
                "Свидетельство о праве собственности (Росреестр)",
                "Акт приема-передачи ключей"
            ],
            correct: 2
        },
        {
            question: "От чего зависит решение банка о предоставлении кредита?",
            options: [
                "Настроения сотрудника банка",
                "Количества обращений заемщика",
                "Дохода и кредитной истории",
                "Времени суток подачи заявки"
            ],
            correct: 2
        },
        {
            question: "Что такое ПСК?",
            options: [
                "Персональный страховой коэффициент",
                "Полная стоимость кредита",
                "Пенсионный страховой капитал",
                "Процентная ставка кредита"
            ],
            correct: 1
        },
        {
            question: "Что входит в полную стоимость кредита (ПСК)?",
            options: [
                "Только основной долг",
                "Основной долг и проценты",
                "Основной долг, проценты, страховки и комиссии",
                "Только штрафы и пени"
            ],
            correct: 2
        },
        {
            question: "Что такое кредитная история?",
            options: [
                "Список всех банков",
                "Досье заемщика с информацией о кредитах",
                "История изменения ставок",
                "Документ о доходах"
            ],
            correct: 1
        },
        {
            question: "Что НЕ входит в кредитную историю?",
            options: [
                "Просрочки платежей",
                "Отказы в кредитах",
                "Цвет глаз заемщика",
                "Судебные взыскания"
            ],
            correct: 2
        },
        {
            question: "Где выгоднее всего оформлять ипотечный кредит?",
            options: [
                "В МФО",
                "В крупных банках с госучастием",
                "У частных кредиторов",
                "Через краудфандинг"
            ],
            correct: 1
        },
        {
            question: "Можно ли поменять валюту кредита на рубли?",
            options: [
                "Автоматически каждый квартал",
                "Нельзя",
                "Можно, но зависит от условий банка",
                "Только в международных организациях"
            ],
            correct: 2
        },
        {
            question: "Когда банк может требовать досрочного погашения всего кредита?",
            options: [
                "При желании заемщика",
                "При длительных просрочках (60+ дней)",
                "При смене работы",
                "При переезде"
            ],
            correct: 1
        },
        {
            question: "Какие санкции предусмотрены за просрочку платежа?",
            options: [
                "Благодарственное письмо",
                "Выезд сотрудников банка",
                "Пени, штрафы, суд",
                "Возврат денег"
            ],
            correct: 2
        },
        {
            question: "Что такое кредитные каникулы?",
            options: [
                "Досрочное погашение",
                "Снижение ставки",
                "Отсрочка платежей на определенный срок",
                "Увеличение суммы кредита"
            ],
            correct: 2
        },
        {
            question: "Какая категория граждан имеет больше шансов на кредит?",
            options: [
                "Пенсионеры",
                "Студенты",
                "Граждане с официальным стабильным доходом",
                "Самозанятые без подтверждения дохода"
            ],
            correct: 2
        },
        {
            question: "Что такое реструктуризация кредита?",
            options: [
                "Продажа долга",
                "Изменение условий кредита для снижения нагрузки",
                "Новый кредит",
                "Закрытие кредита"
            ],
            correct: 1
        },
        {
            question: "Что такое ПДН?",
            options: [
                "Пенсионный доход",
                "Показатель долговой нагрузки",
                "Персональный доход",
                "Процент дохода"
            ],
            correct: 1
        }
    ];

    let currentQuestion = 0;
    let score = 0;
    let userAnswers = [];

    function showQuestion() {
        if (currentQuestion >= questions.length) {
            showResults();
            return;
        }

        const question = questions[currentQuestion];
        quizContent.innerHTML = `
            <div class="quiz-question">
                <div class="quiz-progress">
                    Вопрос ${currentQuestion + 1} из ${questions.length}
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${((currentQuestion + 1) / questions.length) * 100}%"></div>
                    </div>
                </div>
                <p class="question-text">${question.question}</p>
                <div class="quiz-options">
                    ${question.options.map((option, index) => `
                        <button class="quiz-option" onclick="selectAnswer(${index})">
                            <span class="option-letter">${String.fromCharCode(65 + index)}</span>
                            <span class="option-text">${option}</span>
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
    }

    window.selectAnswer = function(selectedIndex) {
        const question = questions[currentQuestion];
        const options = document.querySelectorAll('.quiz-option');
        
        userAnswers.push({
            question: question.question,
            userAnswer: question.options[selectedIndex],
            correctAnswer: question.options[question.correct],
            isCorrect: selectedIndex === question.correct
        });

        options.forEach((option, index) => {
            if (index === question.correct) {
                option.style.backgroundColor = '#d4edda';
                option.style.borderColor = '#c3e6cb';
            } else if (index === selectedIndex && index !== question.correct) {
                option.style.backgroundColor = '#f8d7da';
                option.style.borderColor = '#f5c6cb';
            }
            option.disabled = true;
        });

        if (selectedIndex === question.correct) {
            score++;
        }

        setTimeout(() => {
            currentQuestion++;
            showQuestion();
        }, 1000);
    };

    function showResults() {
        const percentage = (score / questions.length) * 100;
        let message = '';
        let emoji = '';
        
        if (percentage >= 80) {
            message = "Отлично! Вы эксперт в кредитных вопросах!";
            emoji = "🏆";
        } else if (percentage >= 60) {
            message = "Хорошо! Но есть что подучить.";
            emoji = "📚";
        } else {
            message = "Стоит изучить теорию ещё раз!";
            emoji = "🎯";
        }

        quizContent.innerHTML = `
            <div class="quiz-results">
                <h3>Результаты квиза</h3>
                <div class="score-display">
                    <div class="score-circle">${score}/${questions.length}</div>
                    <div class="score-percentage">${Math.round(percentage)}%</div>
                </div>
                <div class="result-emoji">${emoji}</div>
                <p class="result-message">${message}</p>
                <div class="results-details">
                    <button class="btn btn-primary" onclick="restartQuiz()">Пройти ещё раз</button>
                </div>
            </div>
        `;
    }

    window.restartQuiz = function() {
        currentQuestion = 0;
        score = 0;
        userAnswers = [];
        showQuestion();
    };

    showQuestion();
}