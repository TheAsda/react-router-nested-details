import { Link, useLocation } from "react-router"
import { getOrder } from "../data/mock"
import "./OrderItems.css"

export function OrderItems({ depth }: { depth: number }) {
  const { pathname } = useLocation()
  const tail = pathname.replace(/^\/product\/[^/]+\/orders\//, "")
  const parts = tail.split("/associated-order/")
  const orderNumber = parts[depth - 1].split("/")[0]
  const order = orderNumber ? getOrder(orderNumber) : undefined

  if (!order) {
    return (
      <div data-testid="order-items" className="order-items-empty">
        Order not found
      </div>
    )
  }

  return (
    <div data-testid="order-items" className="order-items-container">
      <table>
        <thead>
          <tr>
            <th scope="col">Item</th>
            <th scope="col">Qty</th>
            <th scope="col">Price</th>
            <th scope="col">Line Total</th>
          </tr>
        </thead>
        <tbody>
          {order.items.map((item) => (
            <tr key={item.name}>
              <td>
                <Link className="entity-name" to={`/product/${item.productId}/general-info`}>
                  {item.name}
                </Link>
              </td>
              <td>{item.qty}</td>
              <td>${item.price.toFixed(2)}</td>
              <td>${(item.qty * item.price).toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          <tr>
            <th scope="row" colSpan={3}>Total</th>
            <td>${order.total.toFixed(2)}</td>
          </tr>
        </tfoot>
      </table>
    </div>
  )
}
