function initSimulator() {
    const simulatorContent = document.getElementById('simulator-content');
    if (!simulatorContent) return;

    const scenarios = [
        {
            title: "📺 Телевизор в кредит или со скидкой?",
            situation: "Вы хотите купить телевизор за 60 000 рублей. Первый магазин предлагает рассрочку на полгода без процентов. Второй магазин даёт скидку 10% при оплате сразу.",
            steps: [
                {
                    question: "Что выгоднее?",
                    options: [
                        { text: "Рассрочка — не нужно платить сразу", correct: false, explanation: "Рассрочка удобна, но вы не получаете скидку. Во втором магазине телевизор будет стоить 54 000 рублей." },
                        { text: "Купить со скидкой — выгоднее", correct: true, explanation: "Скидка 10% даёт экономию 6 000 рублей. Это выгоднее, чем платить полную стоимость в рассрочку." },
                        { text: "Оба варианта одинаковы", correct: false, explanation: "Нет, второй вариант дешевле на 6 000 рублей." }
                    ]
                },
                {
                    question: "Сколько составит экономия при покупке со скидкой?",
                    options: [
                        { text: "3 000 рублей", correct: false, explanation: "10% от 60 000 = 6 000 рублей." },
                        { text: "6 000 рублей", correct: true, explanation: "Правильно! 60 000 × 0.1 = 6 000 рублей." },
                        { text: "10 000 рублей", correct: false, explanation: "Слишком много, 10% = 6 000 руб." }
                    ]
                }
            ]
        },
        {
            title: "🏠 Ипотека: низкая ставка или маленький взнос?",
            situation: "Вы покупаете квартиру за 3 млн рублей. Банк А: ставка 9% на 15 лет, первоначальный взнос 20% (600 000 ₽). Банк Б: ставка 10% на 15 лет, первоначальный взнос 10% (300 000 ₽).",
            steps: [
                {
                    question: "Какой вариант выгоднее, если у вас ограниченная сумма накоплений?",
                    options: [
                        { 
                            text: "Банк Б (10%, взнос 10%) — меньше денег сразу", 
                            correct: true, 
                            explanation: "✅ Правильно! Если у вас нет 600 000 рублей на первый взнос, то Банк Б — единственный доступный вариант." 
                        },
                        { 
                            text: "Банк А (9%, взнос 20%) — ставка ниже", 
                            correct: false, 
                            explanation: "❌ Ставка ниже, но нужен взнос 600 000 ₽. Если таких денег нет, этот вариант недоступен." 
                        },
                        { 
                            text: "Зависит от наличия денег на первый взнос", 
                            correct: false, 
                            explanation: "Это верно, но вопрос в том, какой вариант выгоднее. Если денег на взнос нет — только Банк Б." 
                        }
                    ]
                },
                {
                    question: "На что в первую очередь смотреть при выборе ипотеки?",
                    options: [
                        { 
                            text: "На первоначальный взнос", 
                            correct: false, 
                            explanation: "Важно, но если денег на взнос нет, то даже низкая ставка недоступна." 
                        },
                        { 
                            text: "На свои возможности (есть ли нужная сумма)", 
                            correct: true, 
                            explanation: "✅ Верно! Сначала нужно понять, какой вариант вообще доступен по деньгам." 
                        },
                        { 
                            text: "На срок кредита", 
                            correct: false, 
                            explanation: "Срок важен, но главное — доступность кредита." 
                        }
                    ]
                }
            ]
        },
        {
            title: "🚗 Деньги от друга или кредит в банке?",
            situation: "Вы хотите купить автомобиль за 1 млн рублей. У вас есть 500 тыс. Друг предлагает одолжить 500 тыс под 5% годовых. Банк даёт кредит под 12%.",
            steps: [
                {
                    question: "Что выгоднее?",
                    options: [
                        { text: "Взять у друга — ставка ниже", correct: true, explanation: "5% < 12%, это выгоднее." },
                        { text: "Взять в банке — надёжнее", correct: false, explanation: "Надёжность важна, но переплата будет больше." },
                        { text: "Оба варианта одинаковы", correct: false, explanation: "Ставки разные, значит и выгода разная." }
                    ]
                },
                {
                    question: "Чего стоит опасаться при займе у друга?",
                    options: [
                        { text: "Может потребовать вернуть раньше", correct: false, explanation: "Это часть риска." },
                        { text: "Юридические проблемы без договора", correct: false, explanation: "Тоже риск." },
                        { text: "Все перечисленное", correct: true, explanation: "Все варианты — риски. Лучше оформить расписку." }
                    ]
                }
            ]
        },
        {
            title: "💰 Досрочное погашение ипотеки",
            situation: "Семья взяла ипотеку 2 млн на 20 лет под 10%. Через 5 лет они хотят досрочно погасить 500 000 рублей.",
            steps: [
                {
                    question: "Что произойдёт, если досрочно внести 500 000 рублей?",
                    options: [
                        { text: "Переплата не изменится", correct: false, explanation: "Нет, уменьшится, так как уменьшается тело кредита." },
                        { text: "Переплата уменьшится", correct: true, explanation: "Правильно! Меньше долга — меньше процентов." },
                        { text: "Переплата вырастет", correct: false, explanation: "Нет, досрочное погашение всегда выгодно." }
                    ]
                },
                {
                    question: "Что лучше при досрочном погашении?",
                    options: [
                        { text: "Уменьшить срок кредита", correct: false, explanation: "Это выгоднее, но платеж остаётся тем же." },
                        { text: "Уменьшить ежемесячный платёж", correct: false, explanation: "Менее выгодно, чем уменьшение срока." },
                        { text: "Зависит от целей", correct: true, explanation: "Если важна нагрузка — уменьшать платёж, если экономия — срок." }
                    ]
                }
            ]
        },
        {
            title: "⏰ Просрочка по ипотеке",
            situation: "Вы задержали платёж по ипотеке на 2 недели.",
            steps: [
                {
                    question: "Какие последствия?",
                    options: [
                        { text: "Никаких, можно платить когда удобно", correct: false, explanation: "Нет, будут штрафы и пени." },
                        { text: "Пени и штрафы", correct: true, explanation: "За каждый день просрочки начисляются пени." },
                        { text: "Сразу заберут квартиру", correct: false, explanation: "Нет, это крайняя мера при длительных просрочках." }
                    ]
                },
                {
                    question: "Что будет с кредитной историей?",
                    options: [
                        { text: "Ничего", correct: false, explanation: "Просрочка ухудшает кредитную историю." },
                        { text: "История улучшится", correct: false, explanation: "Нет, только ухудшится." },
                        { text: "Она испортится", correct: true, explanation: "Даже небольшая просрочка влияет на кредитную историю." }
                    ]
                }
            ]
        },
        {
            title: "🔄 Рефинансирование",
            situation: "У вас есть кредит под 15% годовых. Банк предлагает рефинансирование под 11%.",
            steps: [
                {
                    question: "Стоит ли соглашаться?",
                    options: [
                        { text: "Да, ставка ниже", correct: true, explanation: "Рефинансирование выгодно при снижении ставки." },
                        { text: "Нет, это ловушка", correct: false, explanation: "Если ставка ниже, это выгодно." },
                        { text: "Только если сумма большая", correct: false, explanation: "Выгодно в любом случае при снижении ставки." }
                    ]
                },
                {
                    question: "На что обратить внимание?",
                    options: [
                        { text: "На новый срок", correct: false, explanation: "Если срок увеличится, переплата может вырасти." },
                        { text: "На комиссии и страховки", correct: false, explanation: "Они могут съесть выгоду." },
                        { text: "На всё перечисленное", correct: true, explanation: "Нужно считать реальную выгоду с учётом всех условий." }
                    ]
                }
            ]
        },
        {
            title: "📊 Кредитная нагрузка",
            situation: "Ваш доход 50 000 руб. У вас уже есть кредит с платежом 15 000 руб. Вы хотите взять ещё один с платежом 10 000 руб.",
            steps: [
                {
                    question: "Какой будет ПДН?",
                    options: [
                        { text: "30%", correct: false, explanation: "15 000 / 50 000 = 30% — это только первый кредит." },
                        { text: "50%", correct: true, explanation: "(15 000 + 10 000) / 50 000 = 50%." },
                        { text: "70%", correct: false, explanation: "Слишком много." }
                    ]
                },
                {
                    question: "Одобрит ли банк второй кредит?",
                    options: [
                        { text: "Да, легко", correct: false, explanation: "При ПДН 50% банк может отказать." },
                        { text: "Нет, нагрузка высокая", correct: true, explanation: "Банки редко одобряют при ПДН выше 50%." },
                        { text: "Зависит от настроения", correct: false, explanation: "Нет, банки считают по формулам." }
                    ]
                }
            ]
        },
        // ✅ ИСПРАВЛЕННЫЙ СЦЕНАРИЙ ПРО КРЕДИТНУЮ ИСТОРИЮ
        {
            title: "📝 Кредитная история",
            situation: "Вы хотите взять ипотеку, но у вас есть несколько просрочек в прошлом.",
            steps: [
                {
                    question: "Как плохая кредитная история повлияет на решение банка?",
                    options: [
                        { 
                            text: "Никак не повлияет, главное — официальный доход", 
                            correct: false, 
                            explanation: "❌ Доход важен, но кредитная история — это репутация заемщика. Банк обязательно её проверит." 
                        },
                        { 
                            text: "Могут отказать или предложить более высокую ставку", 
                            correct: true, 
                            explanation: "✅ Правильно! Плохая история — это риск для банка. Вам могут отказать или дать кредит под высокий процент." 
                        },
                        { 
                            text: "Откажут только если просрочек было очень много", 
                            correct: false, 
                            explanation: "❌ Даже несколько просрочек могут стать причиной отказа или повышения ставки." 
                        }
                    ]
                },
                {
                    question: "Можно ли исправить кредитную историю?",
                    options: [
                        { 
                            text: "Нет, это навсегда", 
                            correct: false, 
                            explanation: "❌ Кредитная история портится, но со временем улучшается при хороших платежах." 
                        },
                        { 
                            text: "Да, если платить вовремя и брать небольшие кредиты", 
                            correct: true, 
                            explanation: "✅ Верно! Положительные платежи перевешивают старые просрочки." 
                        },
                        { 
                            text: "Только через суд или специальные фирмы", 
                            correct: false, 
                            explanation: "❌ Нет, просто платите вовремя — это лучший способ." 
                        }
                    ]
                }
            ]
        },
        {
            title: "💳 Кредитная карта или кредит?",
            situation: "Вам нужно 50 000 рублей на ремонт. Вы можете взять кредит на год под 15% или кредитку с льготным периодом 50 дней.",
            steps: [
                {
                    question: "Что выгоднее, если вернуть через 2 месяца?",
                    options: [
                        { text: "Кредит — ставка ниже", correct: false, explanation: "За 2 месяца проценты по кредиту всё равно будут." },
                        { text: "Кредитка — если уложиться в льготный период", correct: true, explanation: "В льготный период проценты не начисляются." },
                        { text: "Оба варианта одинаковы", correct: false, explanation: "Если не уложиться в льготный период, ставка по карте обычно выше." }
                    ]
                },
                {
                    question: "А если возвращать через год?",
                    options: [
                        { text: "Кредит — ставка ниже", correct: true, explanation: "Ставка по кредиту обычно ниже, чем по кредитке после льготного периода." },
                        { text: "Кредитка — удобнее", correct: false, explanation: "Но дороже." },
                        { text: "Всё равно", correct: false, explanation: "Ставки разные, нужно считать." }
                    ]
                }
            ]
        },
        {
            title: "🏦 Крупный банк или МФО?",
            situation: "Вам срочно нужно 20 000 рублей до зарплаты.",
            steps: [
                {
                    question: "Где лучше взять?",
                    options: [
                        { text: "В банке — ставка ниже", correct: true, explanation: "Банки дают под меньший процент, даже на небольшие суммы." },
                        { text: "В МФО — быстро и без справок", correct: false, explanation: "Быстро, но ставка может быть 0.8% в день — это почти 300% годовых." },
                        { text: "Всё равно", correct: false, explanation: "Разница огромная." }
                    ]
                },
                {
                    question: "Сколько вернёте через месяц в МФО под 1% в день?",
                    options: [
                        { text: "20 000 + 2 000 = 22 000", correct: false, explanation: "1% в день за 30 дней = 30%." },
                        { text: "20 000 + 6 000 = 26 000", correct: true, explanation: "20 000 × 0.01 × 30 = 6 000." },
                        { text: "20 000 + 10 000 = 30 000", correct: false, explanation: "Слишком много." }
                    ]
                }
            ]
        }
    ];

    let currentScenario = 0;
    let currentStep = 0;
    let totalScore = 0;
    let maxPossibleScore = 0;
    scenarios.forEach(s => maxPossibleScore += s.steps.length);

    function showScenario() {
        if (currentScenario >= scenarios.length) {
            showFinalResults();
            return;
        }

        const scenario = scenarios[currentScenario];
        simulatorContent.innerHTML = `
            <div class="simulator-scenario">
                <div class="scenario-header">
                    <h3>${scenario.title}</h3>
                    <div class="scenario-progress">
                        Сценарий ${currentScenario + 1} из ${scenarios.length}
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${((currentScenario + 1) / scenarios.length) * 100}%"></div>
                        </div>
                    </div>
                </div>
                <div class="situation-card">
                    <h4>Ситуация:</h4>
                    <p>${scenario.situation}</p>
                </div>
                <button class="btn btn-primary" onclick="startScenario()">Начать сценарий</button>
            </div>
        `;
    }

    window.startScenario = function() {
        showStep();
    };

    function showStep() {
        const scenario = scenarios[currentScenario];
        const step = scenario.steps[currentStep];
        
        simulatorContent.innerHTML = `
            <div class="simulator-step">
                <div class="step-header">
                    <h3>${scenario.title}</h3>
                    <div class="step-progress">
                        Шаг ${currentStep + 1} из ${scenario.steps.length}
                        <div class="progress-bar">
                            <div class="progress-fill" style="width: ${((currentStep + 1) / scenario.steps.length) * 100}%"></div>
                        </div>
                    </div>
                </div>
                <div class="step-question-card">
                    <p>${step.question}</p>
                </div>
                <div class="step-options">
                    ${step.options.map((opt, idx) => `
                        <button class="step-option" onclick="handleStep(${idx})">
                            <span class="option-indicator">${String.fromCharCode(65 + idx)}</span>
                            <span>${opt.text}</span>
                        </button>
                    `).join('')}
                </div>
            </div>
        `;
    }

    window.handleStep = function(choiceIndex) {
        const scenario = scenarios[currentScenario];
        const step = scenario.steps[currentStep];
        const chosen = step.options[choiceIndex];
        
        const options = document.querySelectorAll('.step-option');
        options.forEach((opt, idx) => {
            if (step.options[idx].correct) {
                opt.style.backgroundColor = '#d4edda';
                opt.style.borderColor = '#c3e6cb';
            } else if (idx === choiceIndex && !step.options[idx].correct) {
                opt.style.backgroundColor = '#f8d7da';
                opt.style.borderColor = '#f5c6cb';
            }
            opt.disabled = true;
        });

        if (chosen.correct) totalScore++;

        setTimeout(() => {
            simulatorContent.innerHTML += `
                <div class="step-feedback">
                    <div class="feedback-card ${chosen.correct ? 'correct' : 'incorrect'}">
                        <h4>${chosen.correct ? '✅ Правильно!' : '❌ Неправильно'}</h4>
                        <p>${chosen.explanation}</p>
                        <button class="btn btn-primary" onclick="nextStep()">Продолжить</button>
                    </div>
                </div>
            `;
        }, 1000);
    };

    window.nextStep = function() {
        currentStep++;
        if (currentStep < scenarios[currentScenario].steps.length) {
            showStep();
        } else {
            currentScenario++;
            currentStep = 0;
            showScenario();
        }
    };

    function showFinalResults() {
        simulatorContent.innerHTML = `
            <div class="simulator-results">
                <h3>Симулятор завершён</h3>
                <div class="score-display">
                    <div class="score-circle">${totalScore}/${maxPossibleScore}</div>
                    <div class="score-percentage">${Math.round((totalScore / maxPossibleScore) * 100)}%</div>
                </div>
                <p class="result-message">Вы прошли ${scenarios.length} сценариев</p>
                <div class="results-details">
                    <button class="btn btn-primary" onclick="restartSimulator()">Сначала</button>
                    <button class="btn btn-secondary" onclick="backToGames()">К играм</button>
                </div>
            </div>
        `;
    }

    window.restartSimulator = function() {
        currentScenario = 0;
        currentStep = 0;
        totalScore = 0;
        showScenario();
    };

    showScenario();
}
