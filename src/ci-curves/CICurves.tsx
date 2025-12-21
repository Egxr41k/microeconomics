import { useEffect, useState } from "react";
import { IPoint } from "../types/IPoint";
import { validatePoints } from "../utils/validatePoints";
import { TangentChart } from "./TangentChart";

interface IModel {
  k: number;
}

function CICurves() {
  const [model, setModel] = useState<IModel>({ k: 1 });

  const [points, setPoints] = useState<IPoint[]>([]);

  useEffect(() => {
    const data: IPoint[] = [];
    for (let i = 0; i < 10; i += 0.1) {
      data.push({
        x: i,
        y: model.k / i,
      });
    }

    setPoints(validatePoints(data));
  }, [model]);

  return (
    <main className="text-center min-h-screen text-white bg-gray-950 px-10">
      <TangentChart points={points} />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 2fr",
        }}
      >
        <label>Budget constraint:</label>
        <div className="m-3 flex overflow-hidden rounded-md border border-solid border-gray-300">
          <input
            className="w-full px-4 py-2 outline-none"
            type="number"
            value={model.k}
            onChange={(e) =>
              setModel((prev) => ({ ...prev, k: Number(e.target.value) }))
            }
          />
        </div>

        <div className="m-5 border-x border-solid border-gray-300">
          <input
            type="range"
            min={0}
            max={10}
            step={1}
            value={model.k}
            onChange={(e) =>
              setModel((prev) => ({ ...prev, k: Number(e.target.value) }))
            }
            className="accent-gray-950 w-full"
          />
        </div>
      </div>

      {/* <>
        {initialData().map((data) => (
          <p>
            x: {data.x}, y: {data.y}
          </p>
        ))}
      </> */}
    </main>
  );
}

export default CICurves;
