// Q1. Student Result Processing (reduce + Classes)

class Student {
  constructor(name, marks) {
    this.name = name;
    this.marks = marks;
  }

  calculateAverage() {
    if (this.marks.length === 0) return 0;
    const total = this.marks.reduce((sum, m) => sum + m, 0);
    return total / this.marks.length;
  }
  getGrade() {
    const avg = this.calculateAverage();
    if (avg >= 75) return "A";
    if (avg >= 60) return "B";
    if (avg >= 40) return "C";
    return "F";
  }
}

const students = [
  new Student("Riya", [90, 85, 80]),
  new Student("Aman", [65, 70, 60]),
  new Student("Neha", [30, 35, 40]),
];

students.forEach((s) =>
  console.log(`${s.name}: Average = ${s.calculateAverage().toFixed(2)}, Grade = ${s.getGrade()}`)
);
