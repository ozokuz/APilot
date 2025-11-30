import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import { Cog } from "lucide-react";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  return (
    <div className="flex-grow flex flex-col items-center justify-center">
      <h1 className="text-8xl pb-12">APilot</h1>
      <div className="grid grid-cols-2 gap-8">
        <Button asChild variant="secondary" size="max">
          <Link to="/sessions">Play</Link>
        </Button>
        <Button asChild variant="secondary" size="max">
          <Link to="/manage">Manage</Link>
        </Button>
      </div>
      <Button asChild variant="ghost" size="max" className="text-4xl mt-8">
        <Link to="/settings">
          <Cog className="size-12 me-4" />
          Settings
        </Link>
      </Button>
    </div>
  );
}
