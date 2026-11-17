// Q7. Banking Application (private field #balance)

class BankAccount {
  #balance;

  constructor(initialBalance = 0) {
    this.#balance = initialBalance;
  }

  deposit(amount) {
    if (amount <= 0) throw new Error("Deposit amount must be positive");
    this.#balance += amount;
    return this.#balance;
  }

  withdraw(amount) {
    if (amount <= 0) throw new Error("Withdrawal amount must be positive");
    if (amount > this.#balance) throw new Error("Insufficient balance");
    this.#balance -= amount;
    return this.#balance;
  }

  getBalance() {
    return this.#balance;
  }
}

const acc = new BankAccount(1000);
console.log("Initial balance:", acc.getBalance());

// Valid deposit
console.log("After deposit of 500:", acc.deposit(500));

// Valid withdrawal
console.log("After withdrawal of 300:", acc.withdraw(300));

// Invalid withdrawal (handled with try/catch)
try {
  acc.withdraw(5000);
} catch (err) {
  console.log("Withdraw 5000 failed ->", err.message);
}

// Invalid deposit (handled with try/catch)
try {
  acc.deposit(-100);
} catch (err) {
  console.log("Deposit -100 failed ->", err.message);
}

// #balance is private, so it cannot be read directly
console.log("Direct access to balance:", acc.balance); // undefined
console.log("Final balance:", acc.getBalance());
