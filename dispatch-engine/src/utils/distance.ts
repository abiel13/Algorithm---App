import type { Driver, Passenger } from "../types/driver";

export function distance(
  driver: Driver,
  passenger: Passenger
) {
  return Math.sqrt(
    (driver.x - passenger.x) ** 2 +
    (driver.y - passenger.y) ** 2
  );
}

// we using the easy maths formula from maths class that uses the hypothenuse of a right angle triangle to calculate the distance between two points in a 2D plane.if your unfamiliar google it , its not a very hard concept hope this was helpful