// let monthlyBudget = 12000;
// letmdayMonth = 30;
// let avrage = monthlyBudget / letmdayMonth;

// let hoursPerDay = 7;
// let ratePerHour = 320;
// let workDayMonth = 21;
// let totalPerMonth = hoursPerDay * ratePerHour * workDayMonth;
// let totalBaseClean = totalPerMonth * 0.40;
// let tax = totalBaseClean * 0.15;

// <p class="vypocet">Celkova suma: ${totalPerMonth}</p>;
// <p class="vypocet">Zaklad dane: ${totalBaseClean}</p>;
// <p class="vypocet">Dane: ${tax}</p>;

// let day = prompt("Введите день:");
// let month = prompt("Введите месяц:");
// let year = prompt("Введите год:");

// document.body.innerHTML = `
//     <h1 class="title">Форматированная дата</h1>
//     <p class="paragraph">Вы ввели дату: <strong>${day}.${month}.${year}</strong></p>
// `;

// // Запрашиваем данные и сразу переводим введенную строку в число
// let celsiusInput = Number(prompt("Введите температуру в градусах Цельсия:"));
// let fahrenheitResult = celsiusInput * 1.8 + 32;

// let fahrenheitInput = Number(prompt("Введите температуру в градусах Фаренгейта:"));
// let celsiusResult = (5 * (fahrenheitInput - 32)) / 9;

// // Выводим результат на экран
// document.body.innerHTML = `
//     <h1 class="title">Конвертер температур</h1>
//     <p class="paragraph">${celsiusInput}°C — это ${fahrenheitResult}°F</p>
//     <p class="paragraph">${fahrenheitInput}°F — это ${celsiusResult}°C</p>
// `;
// let num = 3.67892;

// // Округление вниз
// let floorNum = Math.floor(num);

// // Округление вверх
// let ceilNum = Math.ceil(num);

// // Обычное математическое округление
// let roundNum = Math.round(num);

// // Округление до двух знаков после запятой (используем Number, так как toFixed возвращает строку)
// let fixedNum = Number(num.toFixed(2));

// // Выводим результаты на страницу
// document.body.innerHTML = `
//     <h1 class="title">Результаты округления числа ${num}</h1>
//     <p class="paragraph">Округление вниз: <strong>${floorNum}</strong></p>
//     <p class="paragraph">Округление вверх: <strong>${ceilNum}</strong></p>
//     <p class="paragraph">Обычное математическое: <strong>${roundNum}</strong></p>
//     <p class="paragraph">До двух знаков после запятой: <strong>${fixedNum}</strong></p>
// `;

// // Запрашиваем имя и фамилию у пользователя
// let firstName = prompt("Введите ваше имя:");
// let lastName = prompt("Введите вашу фамилию:");

// // Очищаем строки от случайных пробелов по краям и переводим в нижний регистр
// let cleanFirstName = firstName.trim().toLowerCase();
// let cleanLastName = lastName.trim().toLowerCase();

// // Формируем email-логин с помощью шаблонной строки
// let email = `${cleanFirstName}.${cleanLastName}@gmail.com`;

// // Выводим результат на страницу
// document.body.innerHTML = `
//     <h1 class="title">Регистрация завершена</h1>
//     <p class="paragraph">Ваш новый логин: <strong>${email}</strong></p>
// `;
// // Запрашиваем цену и количество, сразу преобразуя введенные строки в числа
// let pricePerUnit = Number(prompt("Введите цену за 1 штуку (без НДС):"));
// let quantity = Number(prompt("Введите количество штук:"));

// // 1. Рассчитываем общую цену без НДС
// let totalWithoutVat = pricePerUnit * quantity;

// // 2. Рассчитываем сумму НДС (21%)
// let vatSum = totalWithoutVat * 0.21;

// // 3. Рассчитываем общую цену с НДС
// let totalWithVat = totalWithoutVat + vatSum;

// // Выводим все три значения с помощью alert() и шаблонной строки
// alert(`Результаты расчёта:
// - Общая цена без НДС: ${totalWithoutVat}
// - Сумма НДС (21%): ${vatSum}
// - Общая цена с НДС: ${totalWithVat}`);

let userName = prompt("Enter your name");
let userSurname =prompt("Enter your surname");
let email = userName + "." + userSurname +"@email.cz";
document.body.innerHTML = `
    <h1 class="title">Your email</h1>
    <p class="paragraph">Your email is: <strong>${email}</strong></p>
`;