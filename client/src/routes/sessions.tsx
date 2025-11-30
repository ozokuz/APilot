import { createFileRoute, Link } from "@tanstack/react-router";

import { Button } from "@/components/ui/button";
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemMedia,
  ItemTitle,
} from "@/components/ui/item";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { MoreHorizontalIcon, Trash2Icon } from "lucide-react";
import { z } from "zod";
import { useAppForm } from "@/hooks/demo.form";
import { ScrollArea } from "@/components/ui/scroll-area";

export const Route = createFileRoute("/sessions")({
  component: RouteComponent,
});

type SessionItemProps = {
  gameCount: number;
  name: string;
  url: string;
  id: number;
};

function SessionItem(props: SessionItemProps) {
  return (
    <Item>
      <ItemMedia>
        <Avatar>
          <AvatarFallback>{props.gameCount}</AvatarFallback>
        </Avatar>
      </ItemMedia>
      <ItemContent>
        <ItemTitle>{props.name}</ItemTitle>
        <ItemDescription>{props.url}</ItemDescription>
      </ItemContent>
      <ItemActions>
        <Button asChild>
          <Link to="/play">Continue</Link>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" aria-label="More Options">
              <MoreHorizontalIcon />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-50">
            <DropdownMenuGroup>
              <DropdownMenuItem variant="destructive">
                <Trash2Icon />
                Delete
              </DropdownMenuItem>
            </DropdownMenuGroup>
          </DropdownMenuContent>
        </DropdownMenu>
      </ItemActions>
    </Item>
  );
}

const sessions: SessionItemProps[] = [
  {
    id: 1,
    gameCount: 8,
    name: "Testipelago",
    url: "archipelago.gg:35872",
  },
  {
    id: 2,
    gameCount: 2,
    name: "Speedpelago",
    url: "archipelago.gg:27591",
  },
  {
    id: 3,
    gameCount: 1,
    name: "Test",
    url: "localhost:38291",
  },
  {
    id: 4,
    gameCount: 8,
    name: "Testipelago",
    url: "archipelago.gg:35872",
  },
  {
    id: 5,
    gameCount: 2,
    name: "Speedpelago",
    url: "archipelago.gg:27591",
  },
  {
    id: 6,
    gameCount: 1,
    name: "Test",
    url: "localhost:38291",
  },
  {
    id: 7,
    gameCount: 8,
    name: "Testipelago",
    url: "archipelago.gg:35872",
  },
  {
    id: 8,
    gameCount: 2,
    name: "Speedpelago",
    url: "archipelago.gg:27591",
  },
  {
    id: 9,
    gameCount: 1,
    name: "Test",
    url: "localhost:38291",
  },
];

const newSessionSchema = z.object({
  name: z.string().min(1, "Session Name is required"),
  url: z.string().url("Archipelago Server is required"),
});

function SessionForm() {
  const form = useAppForm({
    defaultValues: {
      name: "",
      url: "",
    },
    validators: {
      onBlur: newSessionSchema,
    },
  });

  return (
    <div className="px-4">
      <form className="space-y-4">
        <form.AppField name="name">
          {(field) => <field.TextField label="Session Name" />}
        </form.AppField>
        <form.AppField name="url">
          {(field) => <field.TextField label="Archipelago Server" />}
        </form.AppField>
        <div className="flex justify-center">
          <form.AppForm>
            <form.SubscribeButton label="Start Session" />
          </form.AppForm>
        </div>
      </form>
    </div>
  );
}

function RouteComponent() {
  return (
    <div className="grid h-screen grow grid-cols-2 gap-4 overflow-hidden p-4">
      <div className="bg-card text-card-foreground flex min-h-0 flex-col justify-center gap-2 rounded-lg border py-4">
        <h2 className="text-center text-xl font-semibold">Previous Sessions</h2>
        <ScrollArea className="min-h-0">
          <ul>
            {sessions.map((session) => (
              <li key={session.id}>
                <SessionItem {...session} />
              </li>
            ))}
          </ul>
        </ScrollArea>
      </div>
      <div className="bg-card text-card-foreground flex flex-col justify-center gap-4 rounded-lg border py-4">
        <h2 className="text-center text-xl font-semibold">New Session</h2>
        <SessionForm />
      </div>
    </div>
  );
}
