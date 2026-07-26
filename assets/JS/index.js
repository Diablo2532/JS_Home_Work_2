let purchaseAmount = Number(prompt('Введіть суму покупки:'));
let discount = 0;

if (purchaseAmount > 800) {
  discount = 5;
} else if (purchaseAmount > 500) {
  discount = 3;
}

let finalAmount = purchaseAmount - (purchaseAmount * discount / 100);

alert(`Сума зі знижкою: ${finalAmount} грн.`);