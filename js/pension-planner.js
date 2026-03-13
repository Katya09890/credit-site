// ПЛАНИРОВЩИК КРЕДИТА - РАБОЧАЯ ВЕРСИЯ
function initPlanner() {
    const container = document.getElementById('planner-content');
    if (!container) {
        alert('Ошибка: контейнер planner-content не найден');
        return;
    }

    const profiles = [
        {
            name: "👨‍💼 Молодая семья",
            description: "Хотят купить холодильник за 60 000 руб. Кредит на год под 15%.",
            correct: ["Накопить без кредита", "Сравнить условия", "Проверить ПСК"],
            incorrect: ["Взять первый кредит", "Не читать договор", "Оформить страховку"]
        },
        {
            name: "🏠 Покупатели квартиры",
            description: "Ипотека 2 млн на 20 лет. Ставка 9% vs 10%.",
            correct: ["Считать ПСК", "Учесть доход", "Проверить график"],
            incorrect: ["Смотреть только на ставку", "Соглашаться на страховку", "Не читать договор"]
        },
        {
            name: "🚗 Покупатель авто",
            description: "Автокредит 1 млн на 5 лет под 12%. Досрочное погашение через 2 года.",
            correct: ["Погасить досрочно", "Уменьшить срок", "Проверить штрафы"],
            incorrect: ["Не гасить досрочно", "Тратить деньги на другое", "Оставить всё как есть"]
        },
        {
            name: "💳 Должник по картам",
            description: "Долг 100 000 руб по кредитке под 30%. Рефинансирование под 15%.",
            correct: ["Оформить рефинансирование", "Перестать пользоваться картой", "Платить больше минимума"],
            incorrect: ["Платить только минимум", "Брать новый кредит", "Игнорировать"]
        },
        {
            name: "👵 Пенсионерка",
            description: "Пенсия 25 000 руб. Нужно 50 000 на ремонт. Банк предлагает 20%.",
            correct: ["Посчитать нагрузку", "Рассмотреть МФО осторожно", "Проконсультироваться"],
            incorrect: ["Брать не глядя", "Скрыть доход", "Взять под 1% в день"]
        },
        {
            name: "🧑‍🎓 Студент",
            description: "Нужен ноутбук за 40 000. Подработка 15 000 в месяц.",
            correct: ["Накопить самому", "Попросить в рассрочку", "Попробовать у родителей"],
            incorrect: ["Взять микрозайм", "Купить в кредит без расчёта", "Не читать договор"]
        },
        {
            name: "👨‍👩‍👧‍👦 Семья с ипотекой",
            description: "Ипотека 3 млн под 9% на 20 лет. Получили наследство 500 000 руб.",
            correct: ["Досрочно погасить часть", "Уменьшить срок", "Проверить условия"],
            incorrect: ["Купить машину", "Положить на депозит", "Оставить деньги без дела"]
        },
        {
            name: "💼 Предприниматель",
            description: "Нужно 500 000 на бизнес. Банк даёт под 14% с залогом.",
            correct: ["Оценить бизнес-план", "Сравнить банки", "Просчитать нагрузку"],
            incorrect: ["Взять где дают без залога", "Скрыть доход", "Не читать договор"]
        },
        {
            name: "📉 Плохая кредитная история",
            description: "Отказ в банке из-за старых просрочек. Нужны деньги на лечение.",
            correct: ["Попробовать МФО аккуратно", "Проверить КИ", "Обратиться в банк с хорошим доходом"],
            incorrect: ["Брать где попало", "Соглашаться на 300%", "Взять несколько займов сразу"]
        },
        {
            name: "🤝 Поручитель",
            description: "Друг просит стать поручителем по кредиту 1 млн.",
            correct: ["Оценить риски", "Проверить надёжность друга", "Понять ответственность"],
            incorrect: ["Согласиться не думая", "Отказать сразу", "Подписать не читая"]
        }
    ];

    let current = 0;
    let score = 0;
    let answers = [];

    function show() {
        if (current >= profiles.length) {
            showFinal();
            return;
        }

        const p = profiles[current];
        let html = `
            <div style="background: white; border-radius: 20px; padding: 25px; max-width: 800px; margin: 20px auto; box-shadow: 0 5px 20px rgba(0,0,0,0.1);">
                <h2 style="color: #1e3c72; text-align: center;">${p.name}</h2>
                <p style="background: #f0f4f8; padding: 15px; border-radius: 10px;"><strong>Ситуация:</strong> ${p.description}</p>
                <p style="font-weight: bold; margin: 15px 0;">Выберите правильные советы (2-3):</p>
                <div style="display: grid; gap: 10px; margin-bottom: 20px;" id="options">
        `;

        [...p.correct, ...p.incorrect].sort(() => Math.random() - 0.5).forEach(opt => {
            html += `
                <label style="display: flex; align-items: center; gap: 10px; padding: 10px; border: 2px solid #e0e0e0; border-radius: 10px; cursor: pointer;">
                    <input type="checkbox" value="${opt}" data-correct="${p.correct.includes(opt)}">
                    <span>${opt}</span>
                </label>
            `;
        });

        html += `
                </div>
                <button class="btn btn-primary" onclick="checkPlanner()" style="width: 100%; padding: 15px;">Проверить</button>
            </div>
        `;

        container.innerHTML = html;

        document.querySelectorAll('#options input').forEach(cb => {
            cb.addEventListener('change', function() {
                let checked = document.querySelectorAll('#options input:checked');
                if (checked.length > 3) this.checked = false;
            });
        });
    }

    window.checkPlanner = function() {
        const checked = document.querySelectorAll('#options input:checked');
        const selected = Array.from(checked).map(cb => ({
            text: cb.value,
            correct: cb.dataset.correct === 'true'
        }));

        const p = profiles[current];
        const correct = selected.filter(s => s.correct).length;
        const wrong = selected.filter(s => !s.correct).length;
        const roundScore = Math.max(0, correct - wrong);
        score += roundScore;
        answers.push({ name: p.name, score: roundScore });

        container.innerHTML = `
            <div style="background: white; border-radius: 20px; padding: 30px; max-width: 600px; margin: 20px auto; text-align: center;">
                <h3 style="color: #1e3c72;">Результат</h3>
                <p style="font-size: 1.2rem; margin: 20px 0;">
                    ✅ Правильных: ${correct}<br>
                    ❌ Неверных: ${wrong}<br>
                    ⭐ Баллов: ${roundScore}
                </p>
                <button class="btn btn-primary" onclick="nextPlanner()" style="width: 100%; padding: 15px;">
                    ${current < profiles.length - 1 ? 'Следующая ситуация' : 'Итоги'}
                </button>
            </div>
        `;
    };

    window.nextPlanner = function() {
        current++;
        show();
    };

    function showFinal() {
        container.innerHTML = `
            <div style="background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%); color: white; border-radius: 20px; padding: 40px; text-align: center;">
                <h2 style="font-size: 2.5rem;">🏆 Завершено</h2>
                <p style="font-size: 2rem; margin: 20px;">${score} / ${profiles.length * 3}</p>
                <p>Вы проанализировали ${profiles.length} ситуаций</p>
                <button class="btn btn-light" onclick="restartPlanner()" style="margin-top: 20px;">Сначала</button>
            </div>
        `;
    }

    window.restartPlanner = function() {
        current = 0;
        score = 0;
        answers = [];
        show();
    };

    show();
}