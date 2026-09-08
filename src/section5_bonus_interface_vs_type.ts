// Create a variable called shapeA using an interface and another variable called shapeB using a type alias:
// - Each should define a Shape with width: number and height: number
// Add a comment explaining when you might use one over the other
interface ShapeInterface {
  width: number,
  height: number
}
type ShapeType = {
  width: number,
  height: number
}
// Your code here 👇
let shapeA: ShapeInterface = {
  width: 10,
  height: 5
}
let shapeB: ShapeType = {
  width: 13,
  height: 12
}