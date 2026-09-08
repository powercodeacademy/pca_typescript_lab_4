// Define an enum called Direction with:
// - Up, Down, Left, Right
// Then write a function move that:
// - takes a Direction as an argument
// - returns a string like "Moving Up"
enum Direction {
  Up,
  Down,
  Left,
  Right
}

function move(direction: Direction): string {
  switch (direction) {
    case Direction.Up:
      return "Moving Up";
    case Direction.Down:
      return "Moving Down";
    case Direction.Left:
      return "Moving Left";
    case Direction.Right:
      return "Moving Right";
    default:
      return "Unknown direction";
  }
}

// Example usage:
console.log(move(Direction.Up)); // Output: Moving Up
console.log(move(Direction.Left)); // Output: Moving Left
console.log(move(Direction.Down)); // Output: Moving Down
console.log(move(Direction.Right)); // Output: Moving Right
