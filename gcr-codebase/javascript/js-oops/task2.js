// Q2. Online Food Ordering (map + reduce + Error Handling)

const menu = [
  { item: "Burger", price: 120 },
  { item: "Pizza", price: 250 },
  { item: "Fries", price: 90 },
  { item: "Coke", price: 50 },
];

function calculateBill(orderItems) {
  // map() -> list of prices (throws for an invalid item)
  const prices = orderItems.map((name) => {
    const found = menu.find((m) => m.item.toLowerCase() === name.toLowerCase());
    if (!found) throw new Error(`Invalid item ordered: "${name}" is not on the menu`);
    return found.price;
  });
  // reduce() -> total
  return prices.reduce((total, p) => total + p, 0);
}

const orders = [
  ["Burger", "Fries", "Coke"],
  ["Pizza", "Pasta"], // "Pasta" is invalid
];

orders.forEach((order) => {
  try {
    console.log(`Order [${order.join(", ")}] -> Total bill: Rs.${calculateBill(order)}`);
  } catch (err) {
    console.log(`Order [${order.join(", ")}] failed -> ${err.message}`);
  }
});
