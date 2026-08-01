import { useMemo } from "react";
import type { Driver, Passenger } from "../types/driver";
import { distance } from "../utils/distance";

export function useDispatch(
  drivers: Driver[],
  passenger: Passenger
) {

  const checks = drivers.length;
  const closestDriver = useMemo(() => {

    let winner: Driver | null = null;
    let shortestDistance = Infinity;

    for (const driver of drivers) {

      const d = distance(driver, passenger);

      if (d < shortestDistance) {
        shortestDistance = d;
        winner = driver;
      }
    }

    return {
        driver: winner,
        distance: shortestDistance,
    };

  }, [drivers, passenger]);

  return {
    closestDriver: closestDriver.driver,
    distance: closestDriver.distance,
    checks,
  };
}