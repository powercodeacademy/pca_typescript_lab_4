// Define an enum called Direction with:
// - Up, Down, Left, Right
// Then write a function move that:
// - takes a Direction as an argument
// - returns a string like "Moving Up"

enum Direction {
  Up,
  Down,
  Left,
  Right,
}

function move(direction: Direction): string {
  return `Moving ${Direction[direction]}`
}
