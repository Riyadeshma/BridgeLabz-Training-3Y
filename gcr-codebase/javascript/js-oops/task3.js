// Q3. Product Discount System (constructor function + prototype)

function Product(name, price) {
  this.name = name;
  this.price = price;
}

Product.prototype.applyDiscount = function (percent) {
  return this.price - (this.price * percent) / 100;
};

const p1 = new Product("Laptop", 50000);
const p2 = new Product("Headphones", 2000);
const p3 = new Product("Mouse", 800);

console.log(`${p1.name}: Rs.${p1.price} -> Rs.${p1.applyDiscount(10)} (10% off)`);
console.log(`${p2.name}: Rs.${p2.price} -> Rs.${p2.applyDiscount(25)} (25% off)`);
console.log(`${p3.name}: Rs.${p3.price} -> Rs.${p3.applyDiscount(5)} (5% off)`);

// Abstraction: the caller only writes applyDiscount(percent).
// The discount formula is hidden inside the method, so it is written once
// and reused for every product.
