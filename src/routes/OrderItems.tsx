import { Routes, Route, Link, useParams } from "react-router"
import { useContext } from "react"
import { DrawerContext, CloseUrlContext } from "../contexts/DrawerNav"
import { getOrder } from "../data/mock"
import { ProductDrawerRoute } from "./ProductDrawerRoute"
import "./OrderItems.css"

export function OrderItems() {
  const { orderNumber } = useParams()
  const drawerCtx = useContext(DrawerContext)
  const myPath = `${drawerCtx.basePath}/items`

  const order = orderNumber ? getOrder(orderNumber) : undefined

  return (
    <DrawerContext.Provider value={{ ...drawerCtx, basePath: myPath }}>
      <CloseUrlContext.Provider value={myPath}>
        {order ? (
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
                      <Link className="entity-name" to={`${myPath}/product/${item.productId}/general-info`}>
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
        ) : (
          <div data-testid="order-items" className="order-items-empty">
            Order not found
          </div>
        )}
        <Routes>
          <Route path="product/:productId/*" element={<ProductDrawerRoute />} />
        </Routes>
      </CloseUrlContext.Provider>
    </DrawerContext.Provider>
  )
}
