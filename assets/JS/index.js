// Inline checks are used instead of a helper function (check: null, empty, NaN, 0)

//first
let input1 = prompt('Подайте перше число:');
let input2 = prompt('Подайте друге число:');

// Expanded inline validation (no helper function)
if (
    input1 === null || input1.trim() === '' || isNaN(Number(input1)) || Number(input1) === 0 ||
    input2 === null || input2.trim() === '' || isNaN(Number(input2)) || Number(input2) === 0
) {
    alert('Помилка: значення не повинно бути пустим, нечисловим або рівним 0');
} else {
    let num1 = Number(input1);
    let num2 = Number(input2);
    const sum = num1 + num2;

    if (sum % 5 === 0) {
        alert('Cума кратна 5');
    } else {
        alert('Cума не кратна 5');
    }
}

//second
const firstDish = 'Чай';
const secondDish = 'Кава';
const thirdDish = 'Сік';
const fourthDish = 'Вода';

// Показываем меню прямо в prompt, чтобы пользователь сразу видел варианты
let userChoiceStr = prompt('Чого бажаете? Введіть номер напою:\n1 - ' + firstDish + '\n2 - ' + secondDish + '\n3 - ' + thirdDish + '\n4 - ' + fourthDish);

if (userChoiceStr === null || userChoiceStr.trim() === '') {
    alert('Ви не ввели вибір');
} else if (isNaN(Number(userChoiceStr))) {
    alert('Будь ласка, введіть число від 1 до 4');
} else {
    let userChoice = Number(userChoiceStr);
    if (userChoice === 1) {
      alert('Ви обрали чай');
    } else if (userChoice === 2) {
      alert('Ви обрали каву');
    } else if (userChoice === 3) {
      alert('Ви обрали сік');
    } else if (userChoice === 4) {
      alert('Ви обрали воду');
    } else {
      alert('Такого напою у нас нема');
    }
}

// third
let purchaseInput = prompt('Введіть суму покупки:');

if (purchaseInput === null || purchaseInput.trim() === '' || isNaN(Number(purchaseInput)) || Number(purchaseInput) === 0) {
    alert('Сума покупки не може бути пустою, нечисловою або рівною 0');
} else {
    let purchaseAmount = Number(purchaseInput);
    let discount = 0;

    if (purchaseAmount > 800) {
      discount = 5;
    } else if (purchaseAmount > 500) {
      discount = 3;
    }

    let finalAmount = purchaseAmount - (purchaseAmount * discount / 100);
    alert(`Сума зі знижкою: ${finalAmount} грн.`);
}

//fourth
let firstInput = prompt('Введіть перше число:');
let secondInput = prompt('Введіть друге число:');

if (
    firstInput === null || firstInput.trim() === '' || isNaN(Number(firstInput)) || Number(firstInput) === 0 ||
    secondInput === null || secondInput.trim() === '' || isNaN(Number(secondInput)) || Number(secondInput) === 0
) {
    alert('Число не може бути пустим, нечисловим або рівним 0');
} else {
    let firstNumber = Number(firstInput);
    let secondNumber = Number(secondInput);

    // додаткова перевірка на ділення на нуль
    if (secondNumber === 0) {
        alert('Друге число не може бути 0 (ділення на нуль)');
    } else {
        console.log(firstNumber % secondNumber === 0);
    }
}
