// Define an interface Person with:
// - name: string
// - age: number
// Then define an interface Employee that extends Person with:
// - jobTitle: string
// - department: string
// Finally, create a variable employee1 of type Employee
interface Person {
  name: string,
  age: number
}

interface Employee extends Person {
  jobTitle: string,
  department: string
}
// Your code here 👇
let employee1: Employee = {
  name: "liam",
  age: 26,
  jobTitle: "Student Developer",
  department: "BT"
}