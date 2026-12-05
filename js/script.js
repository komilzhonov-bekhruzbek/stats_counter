// Анимация появления карточек с задержкой
const cards = document.querySelectorAll('.stats__card');

cards.forEach((card, index) => {
    // index - номер карточки: 0, 1, 2
    // Умножаем на 150 мс, чтобы карточки выезжали по очереди
    setTimeout(() => {
        card.classList.add('active');
    }, 400 + index * 400);
});


document.addEventListener('DOMContentLoaded', () => {
    // Находим все элементы с классом stats__number
    const numbers = document.querySelectorAll('.stats__number');

    numbers.forEach(num => {
        const target = +num.dataset.target; // Берём число из data-target
        let count = 0;

        const updateCount = () => {
            // Вычисляем шаг: чем больше число, тем быстрее должен бежать счётчик,
            // чтобы все три цифры добежали примерно за одно и то же время (2 секунды)
            const increment = target / 200;

            if (count < target) {
                count += increment;
                num.innerText = Math.ceil(count); // Округляем до целого

                // Добавляем форматирование для больших чисел (пробелы между тысячами)
                // Например: 150000 -> 150 000
                num.innerText = new Intl.NumberFormat('ru-RU').format(Math.ceil(count));

                requestAnimationFrame(updateCount);
            } else {
                // Когда добежали до цели , фиксируем итоговое значение
                num.innerText = new Intl.NumberFormat('ru-RU').format(target);
            }
        };

        updateCount();
    });
});