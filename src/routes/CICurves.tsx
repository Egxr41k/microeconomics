import { createFileRoute } from "@tanstack/react-router";
import CICurves from "../ci-curves/CICurves";

export const Route = createFileRoute("/CICurves")({
  component: () => <CICurves />,
});
