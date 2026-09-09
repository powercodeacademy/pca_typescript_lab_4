// Create a variable called shapeA using an interface and another variable called shapeB using a type alias:
// - Each should define a Shape with width: number and height: number
// Add a comment explaining when you might use one over the other

interface ShapeInterface {
  width: number
  height: number
}

type ShapeType = {
  width: number
  height: number
}

const shapeA: ShapeInterface = {
  width: 10,
  height: 20,
}

const shapeB: ShapeType = {
  width: 15,
  height: 25,
}

// Use an interface when you want to define a contract that can be extended or
// implemented by classes. Use a type alias for more complex type constructs
// such as unions, tuples, or when you don't need extension.
