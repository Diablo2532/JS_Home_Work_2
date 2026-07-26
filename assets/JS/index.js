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