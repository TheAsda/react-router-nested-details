import { Outlet, useNavigate, useParams } from "react-router"
import { getOrdersByProduct } from "../data/mock"
import "./ProductOrders.css"

export function ProductOrders() {
  const { productId, orderNumber } = useParams()
  const navigate = useNavigate()
  const orders = productId ? getOrdersByProduct(productId) : []

  if (orders.length === 0) {
    return (
      <div data-testid="orders-list" className="orders-empty">
        No orders for this product.
      </div>
    )
  }

  return (
    <section data-testid="orders-list" className="orders-table-container">
      <table>
        <thead>
          <tr>
            <th scope="col">Order</th>
            <th scope="col">Customer</th>
            <th scope="col">Date</th>
            <th scope="col">Status</th>
            <th scope="col">Total</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr
              key={order.orderNumber}
              data-testid="order-row"
              className={
                order.orderNumber === orderNumber
                  ? "order-row--active"
                  : undefined
              }
              onClick={() => navigate(order.orderNumber)}
            >
              <td data-testid={`order-row-${order.orderNumber}`} className="entity-name">{order.orderNumber}</td>
              <td>{order.customerName}</td>
              <td>{new Date(order.date).toLocaleDateString()}</td>
              <td>{order.status}</td>
              <td>${order.total.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <Outlet />
    </section>
  )
}
