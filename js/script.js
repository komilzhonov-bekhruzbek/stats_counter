document.addEventListener('DOMContentLoaded', async () => {
    const grid = document.querySelector('.stats__grid');
    const title = document.querySelector('.stats__title');

    try{
        // Запрашиваем данные
        const response = await fetch('data/data.json');
        //  Проверяем ответ: 200 = всё хорошо, что-то другое = ошибка сервиса
        if (!response.ok) {
            throw new Error('Сервер ответил ошибкой: ' + response.status);
        }

        const data = await response.json(); // Превращаем JSON в обьект в JS
        // Заполняем заголовок и строим карточки
        title.textContent = data.title;

        data.stats.forEach((stat, index) => {
            const card = document.createElement('div');
            card.className = 'stats__card';
            card.innerHTML = `
                <span class="stats__number" data-target="${stat.target}">0</span>
                <p class="stats__label">${stat.label}</p>
            `;
            grid.append(card);

            // Выезд карточки волной
            setTimeout(() => {
                card.classList.add('active');
            }, 400 + index * 400);

            // Запускаем счётчик для этой карточки
            startCounter(card.querySelector('.stats__number'));
        });
    } catch (error) {
        // Если что-то пошло не так - показываем сообщение пользователю
        title.textContent = 'Не удалось загрузить данные';
        console.error('Ошибка загрузки:', error);
    }

});

function startCounter(numElement) {
    const target = +numElement.dataset.target;
    let count = 0;

    const updateCount = () => {
        const increment = target / 200;

        if (count < target) {
            count += increment;
            numElement.textContent = new Intl.NumberFormat('ru-RU').format(Math.ceil(count));
            requestAnimationFrame(updateCount);
        } else {
            numElement.textContent = new Intl.NumberFormat('ru-RU').format(target);
        }
    };

    updateCount();
};

const btn = document.getElementById('btn');
const body = document.body;

btn.addEventListener('click', () => {
    body.classList.toggle('dark');
});