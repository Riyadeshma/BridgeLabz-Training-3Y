// Q4. Employee Inheritance + Runtime Polymorphism

class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }

  work() {
    return `${this.name} is working in ${this.department} department.`;
  }
}

class Manager extends Employee {
  // Overrides Employee.work()
  work() {
    return `${this.name} is managing the ${this.department} team.`;
  }
}

const staff = [
  new Employee("Ravi", "IT"),
  new Manager("Priya", "HR"),
  new Manager("Karan", "Finance"),
];

// Same call, different behaviour chosen at runtime = runtime polymorphism
staff.forEach((e) => console.log(e.work()));
