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