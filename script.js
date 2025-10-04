// Функция кнопки "Поделиться"
function shareProduct(productName) {
    if (navigator.share) {
        navigator.share({
            title: 'Drugie Zycie Drzewa',
            text: `Смотрите ${productName} от Drugie Zycie Drzewa!`,
            url: window.location.href
        }).then(() => {
            console.log('Поделились успешно');
        }).catch(console.error);
    } else {
        alert('Поделиться можно через копирование ссылки: ' + window.location.href);
    }
}

// Форма обратной связи
const form = document.querySelector('form');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Сообщение отправлено!');
});


