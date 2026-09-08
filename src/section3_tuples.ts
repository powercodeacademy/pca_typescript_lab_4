// Create a tuple type called Point that holds two numbers
// Then create a variable destination of type Point and assign it [0, 0]
type Point = [number, number];

let destination: Point = [0, 0];

let pointA: Point = [5, 10];
let pointB: Point = [15, 20];
// Your code here 👇
function calculateDistance(point1: Point, point2: Point): number {
  const deltaX = point2[0] - point1[0];
  const deltaY = point2[1] - point1[1];
  return Math.sqrt(deltaX * deltaX + deltaY * deltaY);
}

const distance = calculateDistance(pointA, pointB);
console.log(`Distance between pointA and pointB: ${distance}`);
