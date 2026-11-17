// Q6. E-Commerce Inventory System (filter, sort, reduce)

const products = [
  { id: 1, name: "Laptop", category: "Electronics", price: 55000, stock: 5 },
  { id: 2, name: "Phone", category: "Electronics", price: 20000, stock: 25 },
  { id: 3, name: "T-Shirt", category: "Clothing", price: 600, stock: 8 },
  { id: 4, name: "Jeans", category: "Clothing", price: 1500, stock: 40 },
  { id: 5, name: "Notebook", category: "Stationery", price: 80, stock: 100 },
  { id: 6, name: "Pen", category: "Stationery", price: 10, stock: 3 },
];

// 1. filter()
function getLowStockProducts(list, threshold = 10) {
  return list.filter((p) => p.stock < threshold);
}

// 2. sort() (copy first so the original array is not changed)
function sortProductsByPrice(list, ascending = true) {
  return [...list].sort((a, b) => (ascending ? a.price - b.price : b.price - a.price));
}

// 3. reduce()
function calculateTotalInventoryValue(list) {
  return list.reduce((total, p) => total + p.price * p.stock, 0);
}

// 4. reduce() + object grouping
function groupByCategory(list) {
  return list.reduce((groups, p) => {
    (groups[p.category] = groups[p.category] || []).push(p);
    return groups;
  }, {});
}

console.log("Low stock:", getLowStockProducts(products).map((p) => p.name));
console.log("Sorted by price:", sortProductsByPrice(products).map((p) => `${p.name}(${p.price})`));
console.log("Total inventory value: Rs.", calculateTotalInventoryValue(products));
console.log("Grouped by category:", JSON.stringify(groupByCategory(products), null, 2));
