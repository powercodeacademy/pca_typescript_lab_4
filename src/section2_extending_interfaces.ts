// Define an interface Person with:
// - name: string
// - age: number
interface Person {
  name: string;
  age: number;
}
// Then define an interface Employee that extends Person with:
// - jobTitle: string
// - department: string
interface Employee extends Person {
  jobTitle: string;
  department: string;
}
// Finally, create a variable employee1 of type Employee
const employee1: Employee = {
  name: "John Doe",
  age: 30,
  jobTitle: "Software Engineer",
  department: "Engineering"
};

// Your code here 👇
let employee2: Employee = {
  name: "Jane Smith",
  age: 28,
  jobTitle: "Product Manager",
  department: "Product"
};
