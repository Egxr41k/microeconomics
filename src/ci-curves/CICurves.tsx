import { IPoint } from "../types/IPoint";
import { SingleChartVisX } from "./SingleChartVisX";

function CICurves() {
  //const [points, setPoints] = useState<IPoint[]>([]);

  const initialData = () => {
    const data: IPoint[] = [];
    for (let i = 0; i < 10; i += 0.1) {
      data.push({
        x: i,
        y: 2 / i,
      });
    }

    return data;
  };

  return (
    <main className="text-center min-h-screen text-white bg-gray-950 px-10">
      <SingleChartVisX points={initialData()} />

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
