// Define an enum called Direction with:
// - Up, Down, Left, Right
// Then write a function move that:
// - takes a Direction as an argument
// - returns a string like "Moving Up"

// Your code here 👇

enum Direction { 
  Up,
  Down,
  Left,
  Right
}
function move(value: Direction) : string {
  switch (value) {
    case Direction.Up:
      return `Moving ${Direction[value]}`;
    case Direction.Down:
      return `Moving ${Direction[value]}`;
    case Direction.Left:
      return `Moving ${Direction[value]}`;
    case Direction.Right:
      return `Moving ${Direction[value]}`;
  }
}

console.log(move(Direction.Up))