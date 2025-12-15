let energyChart;

function loadFormulaPage() {
    const content = document.getElementById('contentWindow');
    if (!content) return;

    content.innerHTML = `
        <div class="formula-card">
            <h2>Формула энергии студента</h2>

            <p class="formula-description">
                Данная формула моделирует уровень энергии студента, учитывая
                учёбу, мотивацию, отдых, социальную активность и случайные факторы.
            </p>

            <div class="formula-inputs">
              <label>Мотивация:
    <input type="number" id="motivation" value="5" min="0">
</label>

<label>Учёба:
    <input type="number" id="study" value="5" min="0">
</label>

<label>Энергия(кофе):
    <input type="number" id="coffee" value="1" min="0" max="10">
</label>

<label>Друзья:
    <input type="number" id="friends" value="3" min="0">
</label>

<label>Отдых:
    <input type="number" id="rest" value="4" min="0">
</label>

<label>Проблемы:
    <input type="number" id="problems" value="2" min="0">
</label>

<label>Случайное число min:
    <input type="number" id="randMin" value="1" min="0">
</label>

<label>Случайное число max:
    <input type="number" id="randMax" value="5" min="0">
</label>
            </div>

            <div class="formula-inputs">
                <button onclick="calculatePeriod(1)">1 день</button>
                <button onclick="calculatePeriod(7)">Неделя</button>
                <button onclick="calculatePeriod(30)">Месяц</button>
            </div>

            <p class="formula-text">
                <strong>Формула:</strong><br>
                <code>
                √MAX(0, Мотивация·5 + Учёба·8 + IF(Кофе&gt;0,10,0)
                + Друзья·3 + Отдых·2 − MAX(0, Отдых − (Мотивация + Проблемы)/2)·4
                + Случайное число)
                </code>
            </p>

            <div class="formula-explanation">
                <p><strong>Что делает формула:</strong></p>
                <ul>
                    <li>Суммирует положительные факторы, повышающие энергию</li>
                    <li>Уменьшает результат при переутомлении и проблемах</li>
                    <li>Добавляет элемент случайности (жизненные обстоятельства)</li>
                    <li>Корень сглаживает резкие скачки энергии</li>
                    <li>MAX(0, ...) не даёт получить отрицательное значение</li>
                </ul>

                <p><strong>Пояснение переменных:</strong></p>
                <ul>
                    <li><strong>Мотивация</strong> — желание учиться (×5)</li>
                    <li><strong>Учёба</strong> — интеллектуальная нагрузка (×8)</li>
                    <li><strong>Кофе</strong> — быстрый бонус энергии (+10)</li>
                    <li><strong>Друзья</strong> — поддержка и общение (×3)</li>
                    <li><strong>Отдых</strong> — восстановление сил (×2)</li>
                    <li><strong>Проблемы</strong> — стресс и сложности</li>
                    <li><strong>Случайное число</strong> — непредсказуемость дня</li>
                </ul>
            </div>

            <p class="formula-result">
                Средняя энергия: <span id="result">0</span>
            </p>

            <canvas id="energyChart"></canvas>
        </div>
    `;

    createChart();
}


/* ===== ФОРМУЛА ===== */
function calculateEnergy() {
    const motivation = clamp(+document.getElementById('motivation').value || 0, 0, Infinity);
    const study = clamp(+document.getElementById('study').value || 0, 0, Infinity);
    const coffee = clamp(+document.getElementById('coffee').value || 0, 0, 10);
    const friends = clamp(+document.getElementById('friends').value || 0, 0, Infinity);
    const rest = clamp(+document.getElementById('rest').value || 0, 0, Infinity);
    const problems = clamp(+document.getElementById('problems').value || 0, 0, Infinity);
    const randMin = clamp(+document.getElementById('randMin').value || 0, 0, Infinity);
    const randMax = clamp(+document.getElementById('randMax').value || 0, randMin, Infinity);

    const randomValue =
        Math.floor(Math.random() * (randMax - randMin + 1)) + randMin;

    let energy = Math.sqrt(Math.max(0,
        motivation * 5 +
        study * 8 +
        (coffee > 0 ? 10 : 0) +
        friends * 3 +
        rest * 2 -
        Math.max(0, rest - (motivation + problems) / 2) * 4 +
        randomValue
    ));

    return clamp(energy, 0, 10);
}

function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}
/* ===== РАСЧЁТ ПЕРИОДА ===== */
function calculatePeriod(days) {
    let values = [];
    let sum = 0;

    for (let i = 0; i < days; i++) {
        const value = calculateEnergy();
        values.push(value.toFixed(2));
        sum += value;
    }

    document.getElementById('result').textContent =
        (sum / days).toFixed(2);

    updateChart(values);
}

/* ===== ГРАФИК ===== */
function createChart() {
    const ctx = document.getElementById('energyChart');

    energyChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: [],
            datasets: [{
                label: 'Энергия',
                data: [],
                borderWidth: 2,
                tension: 0.3
            }]
        },
        options: {
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: { beginAtZero: true }
            }
        }
    });
}

function updateChart(values) {
    energyChart.data.labels = values.map((_, i) => i + 1);
    energyChart.data.datasets[0].data = values;
    energyChart.update();
}
