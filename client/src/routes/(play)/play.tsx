import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/(play)/play')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/(play)/play"!</div>
}
