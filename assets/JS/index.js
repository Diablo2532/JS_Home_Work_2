
//first
let num1 = Number(prompt('Подайте перше число:'));
let num2 = Number(prompt('Подайте друге число:'));
const sum = num1 + num2 ;
// sum of two num are /5 
if (sum % 5 === 0 ) {
    alert('Cума кратна 5')
}
else {
    alert('Cума не кратна 5')
}
//second
const firstDish = 'Чай';
const secondDish = 'Кава';
const thirdDish = 'Сік';
const fourthDish = 'Вода';
let sayMenu = prompt('Чого бажаете ?');
if (sayMenu === 'меню' || sayMenu === 'Меню'){
console.log(
    '1 - ', firstDish, '\n' , 
    '2 - ', secondDish, '\n',
    '3 - ', thirdDish, '\n',
    '4 - ', fourthDish );
}
else {
    alert('Пробачте такого в нас не має');
}
let userChoice = Number(prompt('Що принести ? :'));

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
// third
let purchaseAmount = Number(prompt('Введіть суму покупки:'));
let discount = 0;

if (purchaseAmount > 800) {
  discount = 5;
} else if (purchaseAmount > 500) {
  discount = 3;
}

let finalAmount = purchaseAmount - (purchaseAmount * discount / 100);

alert(`Сума зі знижкою: ${finalAmount} грн.`);

//fourth
let firstNumber = Number(prompt('Введіть перше число:'));
let secondNumber = Number(prompt('Введіть друге число:'));

console.log(firstNumber % secondNumber === 0);

