import Map from "./components/Map";
import { useDrivers } from "./hooks/useDriver";
import { useDispatch } from "./hooks/useDispatch";
import Sidebar from "./components/Sidebar";
import Metrics from "./components/Metrics";

export default function App() {
  const { drivers, passenger, setPassenger } = useDrivers();

  const { closestDriver, distance, checks } = useDispatch(drivers, passenger);


  return (
    <main className="min-h-screen bg-slate-950 w-screen text-white p-10">
      <div className="w-full mx-auto">
        <div className="mb-10">
          <h1 className="text-5xl font-black">Dispatch Engine</h1>

          <p className="text-slate-400 mt-2">
            Simulating how ride-sharing apps match passengers with nearby
            drivers.
          </p>
        </div>

        <div className="w-full flex flex-row gap-12 items-center justify-center ">
          <Map
            drivers={drivers}
            passenger={passenger}
            selectedId={closestDriver?.id ?? null}
            onMovePassenger={(x, y) =>
              setPassenger({
                x,
                y,
              })
            }
          />

          <div className="flex-[0.2] flex-col justify-between gap-6 items-center">
            <Sidebar
              passenger={passenger}
              driver={closestDriver}
              distance={distance}
            />

            <Metrics
    totalDrivers={drivers.length}
    checks={checks}
/>
          </div>
        </div>
      </div>
    </main>
  );
}
