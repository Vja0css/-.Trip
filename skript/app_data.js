// Ждём полной загрузки DOM
document.addEventListener('DOMContentLoaded', function() {
    // Находим все элементы <b> внутри .info, содержащие числа с плюсом
    const counters = document.querySelectorAll('.info b');
    
    counters.forEach(counter => {
        // Получаем исходный текст, например "100+"
        const originalText = counter.innerText;
        // Извлекаем числовую часть (все цифры до знака "+")
        const targetNumber = parseInt(originalText.match(/\d+/)[0], 10);
        // Сохраняем суффикс (в данном случае "+")
        const suffix = originalText.replace(/\d+/, '');
        
        // Начальное значение
        let currentNumber = 0;
        // Шаг увеличения (чем меньше шаг, тем плавнее, но дольше)
        const step = Math.ceil(targetNumber / 100); // делим на 100 шагов
        
        // Запускаем интервал для обновления числа
        const interval = setInterval(() => {
            currentNumber += step;
            if (currentNumber >= targetNumber) {
                currentNumber = targetNumber;
                clearInterval(interval); // останавливаем, когда достигли цели
            }
            // Обновляем текст внутри <b>
            counter.innerText = currentNumber + suffix;
        }, 20); // обновление каждые 20 мс (около 50 кадров/сек)
    });
});