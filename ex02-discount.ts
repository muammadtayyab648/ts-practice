export {};
const price = 3500;
const discountPercent = 20;
const discountAmount = price * discountPercent / 100;
const finalPrice = price - discountAmount;
console.log(`Price: ${price} | Discount: ${discountAmount} | Final price: ${finalPrice}`);