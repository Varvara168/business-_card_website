// ТАБЫ: показываем только нужный тип проектов
const tabs = document.querySelectorAll('.tab');
const projects = document.querySelectorAll('.project');

// при загрузке страницы показываем только сайты
filterProjects('sites');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    filterProjects(tab.dataset.type);
  });
});

function filterProjects(type) {
  projects.forEach(project => {
    project.style.display =
      project.dataset.type === type ? 'block' : 'none';
  });
}

const phoneBtn = document.querySelector('.contact-btn.number');

phoneBtn.addEventListener('click', function(e) {
  e.preventDefault(); // отменяем стандартное поведение ссылки

  const phone = "+7 (960) 832 70 54"; // номер телефона

  navigator.clipboard.writeText(phone).then(() => {
    // меняем текст и цвет кнопки
    phoneBtn.textContent = "Скопировано";
    phoneBtn.classList.add('copied');

    // через 2 секунды возвращаем исходный текст и цвет
    setTimeout(() => {
      phoneBtn.textContent = "Позвонить";
      phoneBtn.classList.remove('copied');
    }, 2000);
  }).catch(err => {
    alert("Не удалось скопировать номер");
    console.error(err);
  });
});

// КАЛЬКУЛЯТОР (frontend)
function calculate() {
  const resultBlock = document.getElementById('calcResult');

  const priceList = `
💰 ПРАЙС-ЛИСТ

1️⃣ Лендинг / простой сайт
(HTML/CSS/JS, адаптив, форма заявки)
💸 15 000 – 25 000 ₽
Срок: 3–5 дней
Включено: адаптив, форма, деплой, базовый SEO
👉 НЕ БЕРИ дешевле 15к, иначе это благотворительность.

2️⃣ Сайт «под ключ» (лендинг + логика)
(форма → почта / Telegram / база)
💸 25 000 – 45 000 ₽
Срок: 5–7 дней
Это твой основной хлеб сейчас

3️⃣ Доработка / поддержка сайтов
(починка, правки, мелкие фичи)
💸 1 500 – 2 000 ₽ / час
Минимум заказ: 3 часа
👉 Отлично для быстрых денег.

4️⃣ Telegram-бот (простой)
(кнопки, меню, заявки, уведомления)
💸 15 000 – 25 000 ₽
Срок: 2–4 дня
Обязательно: бот живёт на сервере, работает 24/7

5️⃣ Telegram-бот (сложный)
(оплаты, базы, интеграции, логика)
💸 30 000 – 60 000 ₽
Тут ты уже выбираешь клиентов

6️⃣ Автоматизация / скрипты
(парсинг, рассылки, API)
💸 20 000 – 50 000 ₽
Цена зависит от задачи
Никогда не называй минимум — сначала ТЗ

7️⃣ Консультация / разбор
(если кто-то просит «посоветоваться»)
💸 3 000 – 5 000 ₽ / час
Бесплатных консультаций НЕТ
`;

  resultBlock.innerHTML = priceList.replace(/\n/g, '<br>');
}

// const calcBtn = document.getElementById("calcBtn");
// const resultBlock = document.getElementById("calcResult");

// calcBtn.addEventListener("click", async () => {
//   const projectType = document.getElementById("projectType").value;
//   const description = document.getElementById("projectDesc").value;

//   resultBlock.innerHTML = "Рассчитываю стоимость…";

//   try {
//     const response = await fetch("http://127.0.0.1:8000/calculate", {
//       method: "POST",
//       headers: {
//         "Content-Type": "application/json"
//       },
//       body: JSON.stringify({
//         project_type: projectType,
//         description: description
//       })
//     });

//     const data = await response.json();

//     resultBlock.innerHTML = `
//       <strong>Примерная оценка проекта:</strong><br><br>
//       ${data.result.replace(/\n/g, "<br>")}
//     `;
//   } catch (error) {
//     resultBlock.innerHTML = "Ошибка расчёта. Попробуйте позже.";
//   }
// });
// function calculate() {
//   const type = document.getElementById('projectType').value;
//   const tz = document.getElementById('tz').value;

//   document.getElementById('calcResult').innerHTML =
//     'Запрос отправлен. Расчёт...';

//   // тут будет fetch к backend
// }

// ПЛАВНЫЙ СКРОЛЛ ДО ЯКОРЕЙ
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});
