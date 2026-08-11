import { useParams } from "react-router"
import { getOrder } from "../data/mock"
import "./OrderShipping.css"

export function OrderShipping() {
  const { orderNumber } = useParams()
  const order = orderNumber ? getOrder(orderNumber) : undefined

  if (!order) {
    return (
      <div data-testid="order-shipping" className="order-shipping-empty">
        Order not found
      </div>
    )
  }

  const { shipping } = order

  return (
    <div data-testid="order-shipping" className="order-shipping">
      <dl className="info-list">
        <div className="info-row">
          <dt>Address</dt>
          <dd>{shipping.address}</dd>
        </div>
        <div className="info-row">
          <dt>City</dt>
          <dd>{shipping.city}</dd>
        </div>
        <div className="info-row">
          <dt>ZIP</dt>
          <dd>{shipping.zip}</dd>
        </div>
        <div className="info-row">
          <dt>Tracking Number</dt>
          <dd>{shipping.trackingNumber ?? "No tracking yet"}</dd>
        </div>
      </dl>
    </div>
  )
}
