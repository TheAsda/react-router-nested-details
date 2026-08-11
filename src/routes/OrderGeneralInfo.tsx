import { Routes, Route, Link, useParams } from "react-router"
import { useContext } from "react"
import { DrawerContext, CloseUrlContext } from "../contexts/DrawerNav"
import { getOrder } from "../data/mock"
import { OrderDrawerRoute } from "./OrderDrawerRoute"
import "./OrderGeneralInfo.css"

function AssociatedOrderRoute() {
  const drawerCtx = useContext(DrawerContext)
  const basePath = `${drawerCtx.basePath}/associated-order`
  return (
    <DrawerContext.Provider value={{ ...drawerCtx, basePath }}>
      <OrderDrawerRoute />
    </DrawerContext.Provider>
  )
}

export function OrderGeneralInfo() {
  const { orderNumber } = useParams()
  const drawerCtx = useContext(DrawerContext)
  const myPath = `${drawerCtx.basePath}/general-info`

  const order = orderNumber ? getOrder(orderNumber) : undefined

  return (
    <DrawerContext.Provider value={{ ...drawerCtx, basePath: myPath }}>
      <CloseUrlContext.Provider value={myPath}>
        {order ? (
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
                to={`${myPath}/associated-order/${order.associatedOrderNumber}`}
                className="associated-order-link"
                data-testid="associated-order-link"
              >
                View Associated Order {order.associatedOrderNumber}
              </Link>
            )}
          </div>
        ) : (
          <p data-testid="order-general-info">Loading...</p>
        )}
        <Routes>
          <Route path="associated-order/:orderNumber/*" element={<AssociatedOrderRoute />} />
        </Routes>
      </CloseUrlContext.Provider>
    </DrawerContext.Provider>
  )
}
