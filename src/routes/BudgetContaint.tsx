import { createFileRoute } from "@tanstack/react-router";
import BudgetConstraint from "../bubget-constaraint/BudgetConstraint";

export const Route = createFileRoute("/BudgetContaint")({
  component: () => <BudgetConstraint />,
});
