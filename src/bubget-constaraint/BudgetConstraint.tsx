import { useEffect, useState } from "react";
import { IPoint } from "../types/IPoint";
import { Chart } from "./Chart";
import { IModel } from "./IModel";

const defaultModel: IModel = {
  m: 5,
  p1: 1,
  p2: 1,
  t: 0,
};

function BudgetConstraint() {
  const [model, setModel] = useState(defaultModel);

  const [points, setPoints] = useState<IPoint[]>([{ x: 0, y: 0 }]);

  const [msg, setMsg] = useState("");

  useEffect(() => {
    const data: IPoint[] = [];
    for (let i = 0; data.length <= 10; i++) {
      data.push({
        x: (i / model.p1) * (1 + model.t),
        y: ((model.m - i) / model.p2) * (1 + model.t),
      });
    }

    const newPoints = data.filter((point) => {
      const isIntegerX = point.x % 1 === 0;
      const isIntegerY = point.y % 1 === 0;

      const isOnAxis = point.x === 0 || point.y === 0;
      const isNonNegative = point.x >= 0 && point.y >= 0;

      return (isNonNegative && isIntegerX && isIntegerY) || isOnAxis;
    });

    setMsg(
      isProsperityImproved(
        points[0],
        points[points.length - 1],
        newPoints[0],
        newPoints[newPoints.length - 1]
      )
        ? "Благосостояние улучшилось"
        : "Благосостояние ухудшилось"
    );

    setPoints(newPoints);
  }, [model]);

  const isProsperityImproved = (
    firstStart: IPoint,
    firstEnd: IPoint,
    secondStart: IPoint,
    secondEnd: IPoint
  ): boolean => {
    return firstStart.y < secondStart.y || firstEnd.x < secondEnd.x;
  };

  return (
    <main className="text-center min-h-screen text-white bg-gray-950 px-10">
      {points.length && <Chart points={points} />}
      <p>{msg}</p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "2fr 1fr 2fr",
        }}
      >
        <label>Budget constraint:</label>
        <div className="m-3 flex overflow-hidden rounded-md border border-solid border-gray-300">
          <input
            className="w-full px-4 py-2 outline-none bg-transparent"
            type="number"
            value={model.m}
            onChange={(e) =>
              setModel((prev) => ({ ...prev, m: Number(e.target.value) }))
            }
          />
        </div>

        <div className="m-5 border-x border-solid border-gray-300">
          <input
            type="range"
            min={0}
            max={10}
            step={1}
            value={model.m}
            onChange={(e) =>
              setModel((prev) => ({ ...prev, m: Number(e.target.value) }))
            }
            className="accent-gray-950 w-full"
          />
        </div>

        <label>First product price:</label>
        <div className="m-3 flex overflow-hidden rounded-md border border-solid border-gray-300">
          <input
            className="w-full px-4 py-2 outline-none"
            type="number"
            value={model.p1}
            onChange={(e) =>
              setModel((prev) => ({ ...prev, p1: Number(e.target.value) }))
            }
          />
        </div>

        <div className="m-5 border-x border-solid border-gray-300">
          <input
            type="range"
            min={0}
            max={10}
            step={1}
            value={model.p1}
            onChange={(e) =>
              setModel((prev) => ({ ...prev, p1: Number(e.target.value) }))
            }
            className="accent-gray-950 w-full"
          />
        </div>

        <label>Second product price:</label>
        <div className="m-3 flex overflow-hidden rounded-md border border-solid border-gray-300">
          <input
            className="w-full px-4 py-2 outline-none"
            type="number"
            value={model.p2}
            onChange={(e) =>
              setModel((prev) => ({ ...prev, p2: Number(e.target.value) }))
            }
          />
        </div>

        <div className="m-5 border-x border-solid border-gray-300">
          <input
            type="range"
            min={0}
            max={10}
            step={1}
            value={model.p2}
            onChange={(e) =>
              setModel((prev) => ({ ...prev, p2: Number(e.target.value) }))
            }
            className="accent-gray-950 w-full"
          />
        </div>

        <label>Tax or subsidy: {model.t * 100}%</label>

        <div className="m-3 flex overflow-hidden rounded-md border border-solid border-gray-300">
          <input
            className="w-full px-4 py-2 outline-none"
            type="number"
            value={model.t}
            onChange={(e) =>
              setModel((prev) => ({ ...prev, t: Number(e.target.value) }))
            }
          />
        </div>

        <div className="m-5 border-x border-solid border-gray-300">
          <input
            type="range"
            min={-1}
            max={1}
            step={0.01}
            value={model.t}
            onChange={(e) =>
              setModel((prev) => ({ ...prev, t: Number(e.target.value) }))
            }
            className="accent-gray-950 w-full"
          />
        </div>
      </div>

      <button
        onClick={() => setModel(defaultModel)}
        className="justify-center rounded-md border px-4 py-2 duration-300 ease-in-out hover:border-emerald-600 hover:text-emerald-700 focus:border-emerald-600 focus:text-emerald-700"
      >
        Reset
      </button>
    </main>
  );
}

export default BudgetConstraint;
