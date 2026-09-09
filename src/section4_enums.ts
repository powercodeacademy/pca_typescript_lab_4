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
  Right,
}

function move(direction: Direction): string {
  if (direction === Direction.Up) {
    return "Moving up"
  } else if (direction === Direction.Down) {
    return "Moving down"
  } else if (direction === Direction.Left) {
    return "Moving left"
  } else {
    return "Moving right"
  }
}