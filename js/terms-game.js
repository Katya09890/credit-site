function initTermsGame() {
    const termsContent = document.getElementById('terms-content');
    if (!termsContent) return;

    const terms = [
        { 
            term: "Кредит", 
            definition: "Финансовая услуга, при которой банк передает деньги заемщику на условиях возвратности, срочности и платности",
            example: "Иван взял кредит 100 000 рублей на покупку мебели"
        },
        { 
            term: "Процентная ставка", 
            definition: "Плата за использование кредитных средств, выраженная в процентах годовых",
            example: "По кредиту 12% годовых — это значит, что за год пользования деньгами нужно доплатить 12% от суммы"
        },
        { 
            term: "ПСК", 
            definition: "Полная стоимость кредита — все расходы заемщика (проценты, страховки, комиссии) в процентах годовых",
            example: "ПСК указывается в квадратной рамке на первой странице договора"
        },
        { 
            term: "ПДН", 
            definition: "Показатель долговой нагрузки — отношение ежемесячных платежей по кредитам к доходу заемщика",
            example: "Если доход 50 000 руб, а платежи 20 000 руб, то ПДН = 40%"
        },
        { 
            term: "Аннуитет", 
            definition: "Способ погашения кредита равными ежемесячными платежами",
            example: "При аннуитете каждый месяц платишь одну и ту же сумму"
        },
        { 
            term: "Дифференцированные платежи", 
            definition: "Платежи, которые уменьшаются к концу срока кредита",
            example: "Сначала платишь больше, потом меньше"
        },
        { 
            term: "Кредитор", 
            definition: "Банк или иная организация, выдающая кредит",
            example: "Сбербанк, ВТБ, Альфа-Банк — это кредиторы"
        },
        { 
            term: "Заемщик", 
            definition: "Физическое или юридическое лицо, которое берет кредит",
            example: "Человек, оформивший кредит в банке — заемщик"
        },
        { 
            term: "Залог", 
            definition: "Имущество, которое обеспечивает возврат кредита",
            example: "При ипотеке квартира находится в залоге у банка"
        },
        { 
            term: "Кредитная история", 
            definition: "Досье заемщика с информацией о его кредитах и платежах",
            example: "Если платить вовремя, кредитная история улучшается"
        },
        { 
            term: "Скоринг", 
            definition: "Система оценки кредитоспособности заемщика",
            example: "Банк проверяет скоринговый балл перед выдачей кредита"
        },
        { 
            term: "Кредитный лимит", 
            definition: "Максимальная сумма, которую банк готов предоставить",
            example: "По кредитной карте установлен лимит 100 000 рублей"
        },
        { 
            term: "Просрочка", 
            definition: "Невыполнение обязательств по погашению кредита в срок",
            example: "Если не внести платеж до 10 числа, возникает просрочка"
        },
        { 
            term: "Пени", 
            definition: "Неустойка, начисляемая за каждый день просрочки",
            example: "Обычно 0.1% от суммы долга за каждый день"
        },
        { 
            term: "Штраф", 
            definition: "Фиксированная сумма за факт просрочки",
            example: "За первый пропуск платежа могут начислить штраф 500 руб"
        },
        { 
            term: "Реструктуризация", 
            definition: "Изменение условий кредита для снижения нагрузки",
            example: "Увеличение срока кредита, чтобы уменьшить ежемесячный платеж"
        },
        { 
            term: "Рефинансирование", 
            definition: "Новый кредит на более выгодных условиях для погашения старых",
            example: "Перекредитование под более низкую ставку"
        },
        { 
            term: "Кредитные каникулы", 
            definition: "Временная отсрочка платежей по кредиту",
            example: "При потере работы можно оформить кредитные каникулы"
        },
        { 
            term: "Ипотека", 
            definition: "Долгосрочный кредит на покупку недвижимости под залог",
            example: "Ипотека на 20 лет на покупку квартиры"
        },
        { 
            term: "Автокредит", 
            definition: "Целевой кредит на покупку автомобиля",
            example: "Куплена машина в автосалоне в кредит"
        },
        { 
            term: "Потребительский кредит", 
            definition: "Кредит на любые нужды (товары, услуги, ремонт)",
            example: "Кредит на покупку холодильника"
        },
        { 
            term: "Кредитная карта", 
            definition: "Карта с возобновляемым кредитным лимитом и льготным периодом",
            example: "Льготный период 50 дней без процентов"
        },
        { 
            term: "МФО", 
            definition: "Микрофинансовая организация — выдает краткосрочные займы",
            example: "Займ до зарплаты под высокий процент"
        },
        { 
            term: "Договор", 
            definition: "Официальный документ, фиксирующий условия кредита",
            example: "Перед подписанием нужно внимательно читать договор"
        },
        { 
            term: "График платежей", 
            definition: "Документ с датами и суммами ежемесячных платежей",
            example: "По графику видно, сколько и когда платить"
        },
        { 
            term: "Досрочное погашение", 
            definition: "Возврат кредита раньше установленного срока",
            example: "Досрочное погашение позволяет сэкономить на процентах"
        },
        { 
            term: "Целевой кредит", 
            definition: "Кредит на конкретную цель (авто, жильё)",
            example: "Автокредит нельзя потратить на ремонт квартиры"
        },
        { 
            term: "Нецелевой кредит", 
            definition: "Кредит, который можно потратить на что угодно",
            example: "Потребительский кредит без отчета о тратах"
        },
        { 
            term: "Поручитель", 
            definition: "Человек, который несет ответственность по кредиту вместе с заемщиком",
            example: "Если заемщик не платит, банк требует с поручителя"
        },
        { 
            term: "Коллекторы", 
            definition: "Агентства, которые занимаются взысканием просроченных долгов",
            example: "Банк может продать долг коллекторам"
        }
    ];

    let currentRound = 0;
    const totalRounds = 20;
    let score = 0;
    let usedIndexes = [];
    let rounds = [];

    function createRounds() {
        rounds = [];
        usedIndexes = [];
        const shuffled = [...Array(terms.length).keys()].sort(() => Math.random() - 0.5);
        
        for (let i = 0; i < totalRounds; i++) {
            const termIndex = shuffled[i];
            usedIndexes.push(termIndex);
            const correctTerm = terms[termIndex];
            
            const wrongIndexes = shuffled.filter(idx => !usedIndexes.includes(idx)).slice(0, 3);
            const wrongTerms = wrongIndexes.map(idx => terms[idx]);
            const allOptions = [correctTerm, ...wrongTerms].sort(() => Math.random() - 0.5);
            
            rounds.push({
                definition: correctTerm.definition,
                example: correctTerm.example,
                options: allOptions,
                correctTerm: correctTerm.term
            });
        }
    }

    function showRound() {
        if (currentRound >= rounds.length) {
            showResults();
            return;
        }

        const round = rounds[currentRound];
        termsContent.innerHTML = `
            <div class="terms-game-round">
                <div class="round-progress">
                    Термин ${currentRound + 1} из ${totalRounds}
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: ${((currentRound + 1) / totalRounds) * 100}%"></div>
                    </div>
                </div>
                
                <div class="definition-card">
                    <p class="definition-text">${round.definition}</p>
                    ${round.example ? `<p class="example-text"><strong>Пример:</strong> ${round.example}</p>` : ''}
                </div>

                <div class="terms-options">
                    <h4>Выберите правильный термин:</h4>
                    ${round.options.map((option, index) => `
                        <button class="term-option" onclick="selectTerm('${option.term}', '${round.correctTerm}')">
                            <span class="option-number">${index + 1}</span>
                            <span class="term-text">${option.term}</span>
                        </button>
                    `).join('')}
                </div>

                <div class="current-score">
                    Правильных ответов: <strong>${score}</strong> из ${currentRound}
                </div>
            </div>
        `;
    }

    window.selectTerm = function(selected, correct) {
        const options = document.querySelectorAll('.term-option');
        
        options.forEach(option => {
            const termText = option.querySelector('.term-text').textContent;
            if (termText === correct) {
                option.style.backgroundColor = '#d4edda';
                option.style.borderColor = '#c3e6cb';
            } else if (termText === selected && selected !== correct) {
                option.style.backgroundColor = '#f8d7da';
                option.style.borderColor = '#f5c6cb';
            }
            option.disabled = true;
        });

        if (selected === correct) {
            score++;
        }

        const round = rounds[currentRound];
        const explanationDiv = document.createElement('div');
        explanationDiv.className = 'answer-explanation';
        explanationDiv.innerHTML = `
            <div class="explanation-content ${selected === correct ? 'correct' : 'incorrect'}">
                <h4>${selected === correct ? '✅ Правильно!' : '❌ Неправильно'}</h4>
                <p><strong>Правильный термин:</strong> ${correct}</p>
                <p><strong>Определение:</strong> ${round.definition}</p>
                <button class="btn btn-primary" onclick="nextTermRound()">Продолжить</button>
            </div>
        `;

        setTimeout(() => {
            termsContent.appendChild(explanationDiv);
        }, 1000);
    };

    window.nextTermRound = function() {
        currentRound++;
        if (currentRound < rounds.length) {
            showRound();
        } else {
            showResults();
        }
    };

    function showResults() {
        const percentage = (score / totalRounds) * 100;
        termsContent.innerHTML = `
            <div class="terms-results">
                <h3>Результаты</h3>
                <div class="score-display">
                    <div class="score-circle">${score}/${totalRounds}</div>
                    <div class="score-percentage">${Math.round(percentage)}%</div>
                </div>
                <p class="result-message">Вы знаете ${score} терминов из ${totalRounds}</p>
                <div class="results-details">
                    <button class="btn btn-primary" onclick="restartTermsGame()">Играть снова</button>
                    <button class="btn btn-secondary" onclick="backToGames()">К списку игр</button>
                </div>
            </div>
        `;
    }

    window.restartTermsGame = function() {
        currentRound = 0;
        score = 0;
        createRounds();
        showRound();
    };

    createRounds();
    showRound();
}