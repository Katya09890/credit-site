function initCrossword() {
    const container = document.getElementById('crossword-content');
    if (!container) return;

    // Ребусы и ответы
    const puzzles = [
        { 
            image: '💳 + ❓', 
            hint: 'Деньги, взятые в долг у банка',
            answer: 'КРЕДИТ',
            desc: 'КРЕДИТ'
        },
        { 
            image: '📈 + %', 
            hint: 'Плата за использование кредита',
            answer: 'ПРОЦЕНТ',
            desc: 'ПРОЦЕНТ'
        },
        { 
            image: '🏦 + 📋', 
            hint: 'Организация, выдающая кредиты',
            answer: 'БАНК',
            desc: 'БАНК'
        },
        { 
            image: '📊 + % + 📅', 
            hint: 'Годовая стоимость кредита',
            answer: 'СТАВКА',
            desc: 'СТАВКА'
        },
        { 
            image: '🏠 + 💰', 
            hint: 'Кредит на покупку жилья',
            answer: 'ИПОТЕКА',
            desc: 'ИПОТЕКА'
        },
        { 
            image: '🚗 + 💳', 
            hint: 'Кредит на покупку машины',
            answer: 'АВТОКРЕДИТ',
            desc: 'АВТОКРЕДИТ'
        },
        { 
            image: '📆 + =', 
            hint: 'Равные ежемесячные платежи',
            answer: 'АННУИТЕТ',
            desc: 'АННУИТЕТ'
        },
        { 
            image: '📉 + 📈', 
            hint: 'Платежи, уменьшающиеся к концу срока',
            answer: 'ДИФФЕРЕНЦИРОВАННЫЕ',
            desc: 'ДИФФЕРЕНЦИРОВАННЫЕ'
        },
        { 
            image: '⏰ + ❌', 
            hint: 'Нарушение графика платежей',
            answer: 'ПРОСРОЧКА',
            desc: 'ПРОСРОЧКА'
        },
        { 
            image: '📜 + 👤', 
            hint: 'Досье заемщика',
            answer: 'ИСТОРИЯ',
            desc: 'КРЕДИТНАЯ ИСТОРИЯ'
        },
        { 
            image: '🔒 + 🏠', 
            hint: 'Имущество под залог',
            answer: 'ЗАЛОГ',
            desc: 'ЗАЛОГ'
        },
        { 
            image: '📦 + 💰', 
            hint: 'Максимальная сумма кредита',
            answer: 'ЛИМИТ',
            desc: 'ЛИМИТ'
        },
        { 
            image: '⚖️ + 📊', 
            hint: 'Соотношение платежей к доходу',
            answer: 'НАГРУЗКА',
            desc: 'ПДН'
        },
        { 
            image: '✍️ + 📄', 
            hint: 'Документ о выдаче кредита',
            answer: 'ДОГОВОР',
            desc: 'ДОГОВОР'
        },
        { 
            image: '👤 + 💳', 
            hint: 'Тот, кто берет кредит',
            answer: 'ЗАЕМЩИК',
            desc: 'ЗАЕМЩИК'
        }
    ];

    let currentPuzzle = 0;
    let score = 0;
    let userAnswers = [];

    function showPuzzle() {
        if (currentPuzzle >= puzzles.length) {
            showResults();
            return;
        }

        const puzzle = puzzles[currentPuzzle];
        
        container.innerHTML = `
            <div style="background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%); padding: 30px; border-radius: 30px; font-family: Arial, sans-serif; color: white; text-align: center;">
                <h2 style="font-size: 2rem; margin-bottom: 10px;">🧩 Кредитные ребусы</h2>
                <p style="font-size: 1.1rem; opacity: 0.9; margin-bottom: 20px;">Разгадай ребус и впиши слово</p>
                
                <div style="background: rgba(255,255,255,0.2); backdrop-filter: blur(10px); padding: 30px; border-radius: 30px; margin: 20px 0;">
                    <div style="font-size: 4rem; line-height: 1.4; margin-bottom: 15px;">
                        ${puzzle.image}
                    </div>
                    
                    <p style="font-size: 1.3rem; background: rgba(255,255,255,0.3); padding: 10px; border-radius: 50px; display: inline-block; color: #ffd700;">
                        💡 ${puzzle.hint}
                    </p>
                </div>

                <div style="margin: 30px 0;">
                    <input type="text" id="answerInput" placeholder="Введи ответ..." 
                        style="width: 80%; max-width: 400px; padding: 15px 20px; font-size: 1.2rem; border: none; border-radius: 50px; text-align: center; background: white; color: #333; box-shadow: 0 5px 15px rgba(0,0,0,0.2);">
                </div>

                <div style="display: flex; gap: 15px; justify-content: center; margin: 20px 0;">
                    <button class="btn btn-light" onclick="checkAnswer()" style="background: white; color: #1e3c72; border: none; padding: 12px 30px; border-radius: 50px; font-weight: bold; font-size: 1.1rem;">✅ Проверить</button>
                    <button class="btn btn-outline" onclick="skipPuzzle()" style="background: transparent; color: white; border: 2px solid white; padding: 12px 30px; border-radius: 50px; font-weight: bold; font-size: 1.1rem;">⏭️ Пропустить</button>
                </div>

                <div style="margin-top: 20px; font-size: 1.1rem;">
                    🧩 Ребус ${currentPuzzle + 1} из ${puzzles.length}  |  ⭐ Правильных: ${score}
                </div>
            </div>
        `;

        // Добавляем функции в глобальную область
        window.checkAnswer = function() {
            const input = document.getElementById('answerInput');
            const userAnswer = input.value.trim().toUpperCase();
            const correct = puzzle.answer;

            if (userAnswer === correct) {
                score++;
                userAnswers.push({ puzzle: currentPuzzle + 1, correct: true });
                showMessage('✅ Правильно! Молодец!', 'success');
                setTimeout(() => {
                    currentPuzzle++;
                    showPuzzle();
                }, 1000);
            } else {
                userAnswers.push({ puzzle: currentPuzzle + 1, correct: false });
                showMessage('❌ Неправильно. Попробуй ещё!', 'error');
            }
        };

        window.skipPuzzle = function() {
            userAnswers.push({ puzzle: currentPuzzle + 1, correct: false });
            currentPuzzle++;
            showPuzzle();
        };
    }

    function showMessage(text, type) {
        const msgDiv = document.createElement('div');
        msgDiv.style = `
            position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%);
            background: ${type === 'success' ? '#4CAF50' : '#f44336'};
            color: white; padding: 20px 40px; border-radius: 50px;
            font-size: 1.3rem; font-weight: bold; box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            z-index: 1000; animation: fadeIn 0.3s;
        `;
        msgDiv.textContent = text;
        container.appendChild(msgDiv);
        setTimeout(() => msgDiv.remove(), 1000);
    }

    function showResults() {
        const correctCount = userAnswers.filter(a => a.correct).length;
        const percentage = Math.round((correctCount / puzzles.length) * 100);
        
        container.innerHTML = `
            <div style="background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%); padding: 40px; border-radius: 30px; font-family: Arial, sans-serif; color: white; text-align: center;">
                <h2 style="font-size: 2.5rem; margin-bottom: 20px;">🏆 Результаты</h2>
                
                <div style="background: rgba(255,255,255,0.2); backdrop-filter: blur(10px); padding: 30px; border-radius: 30px; margin: 20px 0;">
                    <div style="font-size: 5rem; margin-bottom: 20px;">🎉</div>
                    <p style="font-size: 2rem; font-weight: bold;">${correctCount} / ${puzzles.length}</p>
                    <p style="font-size: 1.3rem;">${percentage}% правильных ответов</p>
                </div>

                <p style="font-size: 1.3rem; margin: 20px 0;">
                    ${percentage === 100 ? '🌟 Идеально! Ты мастер ребусов!' : 
                      percentage >= 70 ? '👍 Хороший результат!' : 
                      '💪 Попробуй ещё раз!'}
                </p>

                <div style="display: flex; gap: 15px; justify-content: center; margin: 30px 0;">
                    <button class="btn btn-light" onclick="restartGame()" style="background: white; color: #1e3c72; border: none; padding: 15px 40px; border-radius: 50px; font-weight: bold; font-size: 1.1rem;">🔄 Играть снова</button>
                    <button class="btn btn-outline" onclick="backToGames()" style="background: transparent; color: white; border: 2px solid white; padding: 15px 40px; border-radius: 50px; font-weight: bold; font-size: 1.1rem;">🎮 К играм</button>
                </div>
            </div>
        `;

        window.restartGame = function() {
            currentPuzzle = 0;
            score = 0;
            userAnswers = [];
            showPuzzle();
        };
    }

    showPuzzle();
}