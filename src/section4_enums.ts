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

function move(direction: Direction): string {
  switch (direction) {
    case Direction.Up:
      return "Moving up";

    case Direction.Down:
      return "Moving down";

    case Direction.Left:
      return "Moving left";

    case Direction.Right:
      return "Moving right";
  }
}