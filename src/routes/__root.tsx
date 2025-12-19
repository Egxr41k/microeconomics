import { Link, Outlet, createRootRoute } from "@tanstack/react-router";

export const Route = createRootRoute({
  component: () => (
    <div className="min-h-screen bg-gray-950 text-white">
      <header className="border-b border-gray-800 p-4 flex gap-4">
        <Link to="/" className="[&.active]:text-emerald-400">
          Home
        </Link>
        <Link to="/BudgetContaint" className="[&.active]:text-blue-400">
          BudgetContaint
        </Link>
        <Link to="/CICurves" className="[&.active]:text-blue-400">
          CICurves
        </Link>
      </header>

      <main className="p-6">
        <Outlet />
      </main>
    </div>
  ),
});
