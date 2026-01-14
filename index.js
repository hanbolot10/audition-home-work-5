function calculateTotal(price, discountPercent) {
 
  let discount = price * (discountPercent / 100);


  let total = price - discount;


  return total;
}


let result1 = calculateTotal(1000, 10);
let result2 = calculateTotal(2500, 20);
let result3 = calculateTotal(500, 5);


console.log(result1); 
console.log(result2); 
console.log(result3); 
