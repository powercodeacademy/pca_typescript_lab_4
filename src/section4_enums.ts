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
// Your code here 👇
function move(dir: Direction): string {
  switch(dir) {
    case Direction.Up:
      return "Moving Up"
    case Direction.Down:
      return "Moving Down"
    case Direction.Left:
      return "Moving Left"
    case Direction.Right:
      return "Moving Right"
  }
}