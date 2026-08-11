import { Link, Outlet, useLocation, useParams } from "react-router"
import { getOrder } from "../data/mock"
import "./OrderGeneralInfo.css"

export function OrderGeneralInfo({ depth }: { depth: number }) {
  const { productId } = useParams()
  const { pathname } = useLocation()

  const tail = pathname.replace(/^\/product\/[^/]+\/orders\//, "")
  const parts = tail.split("/associated-order/")
  const orderNumber = parts[depth - 1].split("/")[0]
  const order = orderNumber ? getOrder(orderNumber) : undefined

  if (!order || order.productId !== productId) {
    return <p data-testid="order-general-info">Loading...</p>
  }

  return (
    <div data-testid="order-general-info" className="order-info">
      <dl className="info-list">
        <div className="info-row">
          <dt>Order Number</dt>
          <dd>{order.orderNumber}</dd>
        </div>
        <div className="info-row">
          <dt>Date</dt>
          <dd>{new Date(order.date).toLocaleDateString()}</dd>
        </div>
        <div className="info-row">
          <dt>Status</dt>
          <dd>
            <span className={`status-badge status-${order.status}`}>{order.status}</span>
          </dd>
        </div>
        <div className="info-row">
          <dt>Total</dt>
          <dd>${order.total.toFixed(2)}</dd>
        </div>
        <div className="info-row">
          <dt>Customer</dt>
          <dd>{order.customerName}</dd>
        </div>
      </dl>

      {order.associatedOrderNumber && (
        <Link
          to={`associated-order/${order.associatedOrderNumber}`}
          className="associated-order-link"
          data-testid="associated-order-link"
        >
          View Associated Order {order.associatedOrderNumber}
        </Link>
      )}

      <Outlet />
    </div>
  )
}
