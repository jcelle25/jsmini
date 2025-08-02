// Starter data
const students = [
  { name: "Anna", grade: 92 },
  { name: "Ben", grade: 78 },
  { name: "Clara", grade: 88 },
  { name: "David", grade: 84 },
  { name: "Ella" } // no grade, should use default
];

// Start coding here...

// 4 & 5: Destructured function with default parameter
function displayStudent({ name, grade = 0 }) {
  return `Student: ${name}, Grade: ${grade}`;
}

// 1. Uppercase Names
const uppercaseDiv = document.getElementById("uppercaseNames");
students.forEach(student => {
  const p = document.createElement("p");
  p.textContent = student.name.toUpperCase();
  uppercaseDiv.appendChild(p);
});

// 2. Top Students (≥ 85)
const topDiv = document.getElementById("topStudents");
const topStudents = students.filter(s => (s.grade ?? 0) >= 85);
topStudents.forEach(student => {
  const p = document.createElement("p");
  p.textContent = `${student.name} - ${student.grade}`;
  topDiv.appendChild(p);
});

// 3. Average Grade
const total = students.reduce((sum, student) => sum + (student.grade ?? 0), 0);
const average = total / students.length;
document.getElementById("averageGrade").textContent = average.toFixed(2);

// 4 & 5. Display all students using formatted function
const studentDisplayDiv = document.getElementById("studentDisplay");
students.forEach(student => {
  const p = document.createElement("p");
  p.textContent = displayStudent(student);
  studentDisplayDiv.appendChild(p);
});