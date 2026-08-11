import "./NotFound.css"

export interface NotFoundProps {
  message?: string
}

export function NotFound({ message = "Not found" }: NotFoundProps) {
  return (
    <div data-testid="not-found" className="not-found">
      <p>{message}</p>
    </div>
  )
}
