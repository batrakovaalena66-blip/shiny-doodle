// 1. Инициализация Telegram Web App
const tg = window.Telegram.WebApp;
tg.expand(); // Раскрываем приложение на весь экран
console.log('User ID:', tg.initDataUnsafe.user?.id);

// 2. Наши данные о породах собак (можно расширить)
const dogBreeds = [
    { name: "Золотистый ретривер", image: "https://cdn.royalcanin-weshare-online.io/UCImMmgBaxEApS7LQSUG/v1/bd13h-the-golden-retriever-a-complete-guide-hero", description: "Дружелюбный, умный и преданный компаньон. Отлично ладит с детьми." },
    { name: "Сибирский хаски", image: "https://www.purina.ru/sites/default/files/2021-10/husky_0.jpg", description: "Энергичная, независимая и выносливая собака с внешностью волка." },
    { name: "Французский бульдог", image: "https://www.purina.ru/sites/default/files/2021-10/french-bulldog_0.jpg", description: "Компактная, весёлая и ласковая собака, идеальная для квартиры." },
    { name: "Немецкая овчарка", image: "https://cdn.royalcanin-weshare-online.io/ZFhFuh8BaxEApS7LtQVR/v12/bd158german-shepherd-adult-black-and-tan-standing-hero", description: "Умная, смелая и универсальная служебная порода." },
    { name: "Корги", image: "https://cdn.royalcanin-weshare-online.io/91d5uWgBaxEApS7LwQXI/v4/bd250-cardigan-welsh-corgi-adult-standing", description: "Активная, сообразительная и жизнерадостная пастушья собака." },
    { name: "Бигль", image: "https://www.purina.ru/sites/default/files/2021-10/beagle_0.jpg", description: "Любознательная, весёлая и отличный компаньон для охоты." }
];

// 3. Переменные для работы теста
let currentStep = 0;
const totalSteps = 5; // Упростим до 5 шагов для примера
const userChoices = []; // Здесь будут названия выбранных пород

// 4. Функция для получения двух случайных разных пород
function getTwoRandomBreeds() {
    const shuffled = [...dogBreeds].sort(() => 0.5 - Math.random());
    return shuffled.slice(0, 2);
}

// 5. Функция отображения нового вопроса
function showNewQuestion() {
    if (currentStep >= totalSteps) {
        showFinalResult();
        return;
    }

    document.getElementById('current').textContent = currentStep + 1;
    const [breed1, breed2] = getTwoRandomBreeds();
    const container = document.getElementById('photosContainer');
    
    container.innerHTML = `
        <button class="photo-btn" onclick="makeChoice('${breed1.name}')">
            <img src="${breed1.image}" alt="${breed1.name}">
            <div class="breed-name">${breed1.name}</div>
        </button>
        <button class="photo-btn" onclick="makeChoice('${breed2.name}')">
            <img src="${breed2.image}" alt="${breed2.name}">
            <div class="breed-name">${breed2.name}</div>
        </button>
    `;
}

// 6. Функция обработки выбора пользователя
window.makeChoice = function(breedName) {
    userChoices.push(breedName);
    currentStep++;
    showNewQuestion();
};

// 7. Функция определения результата (самая простая логика)
function calculateResult() {
    // Считаем, какая порода выбиралась чаще всего
    const frequency = {};
    userChoices.forEach(breed => {
        frequency[breed] = (frequency[breed] || 0) + 1;
    });
    
    // Находим породу с максимальным количеством выборов
    let maxCount = 0;
    let resultBreed = dogBreeds[0].name;
    for (const [breed, count] of Object.entries(frequency)) {
        if (count > maxCount) {
            maxCount = count;
            resultBreed = breed;
        }
    }
    
    return dogBreeds.find(b => b.name === resultBreed);
}

// 8. Функция показа финального результата
function showFinalResult() {
    const result = calculateResult();
    document.getElementById('app').style.display = 'none';
    document.getElementById('resultContainer').style.display = 'block';
    
    document.getElementById('resultBreed').textContent = result.name;
    document.getElementById('resultImage').src = result.image;
    document.getElementById('resultDescription').textContent = result.description;
    
    // Опционально: можно отправить результат в Telegram
    tg.sendData(JSON.stringify({
        user_id: tg.initDataUnsafe.user?.id,
        breed: result.name
    }));
}

// 9. Запускаем первый вопрос
showNewQuestion();