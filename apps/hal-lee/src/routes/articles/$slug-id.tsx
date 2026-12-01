import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/articles/$slug-id')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/blogs/$slug-id"!</div>
}