import { Routes, Route, useNavigate, useParams } from "react-router"
import { useContext } from "react"
import { DrawerContext, CloseUrlContext } from "../contexts/DrawerNav"
import { getOrdersByProduct } from "../data/mock"
import { OrderDrawerRoute } from "./OrderDrawerRoute"
import "./ProductOrders.css"

export function ProductOrders() {
  const { productId, orderNumber } = useParams()
  const navigate = useNavigate()
  const drawerCtx = useContext(DrawerContext)
  const myPath = `${drawerCtx.basePath}/orders`

  const orders = productId ? getOrdersByProduct(productId) : []

  return (
    <DrawerContext.Provider value={{ ...drawerCtx, basePath: myPath }}>
      <CloseUrlContext.Provider value={myPath}>
        {orders.length === 0 ? (
          <div data-testid="orders-list" className="orders-empty">
            No orders for this product.
          </div>
        ) : (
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
                    onClick={() => navigate(`${myPath}/order/${order.orderNumber}`)}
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
          </section>
        )}
        <Routes>
          <Route path="order/:orderNumber/*" element={<OrderDrawerRoute />} />
        </Routes>
      </CloseUrlContext.Provider>
    </DrawerContext.Provider>
  )
}
