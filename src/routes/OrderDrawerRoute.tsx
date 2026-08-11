import { Routes, Route, Navigate, useNavigate, useParams } from "react-router"
import { useContext } from "react"
import { Drawer } from "../components/Drawer"
import { Tabs } from "../components/Tabs"
import { DrawerContext, CloseUrlContext } from "../contexts/DrawerNav"
import { getOrder } from "../data/mock"
import { OrderGeneralInfo } from "./OrderGeneralInfo"
import { OrderItems } from "./OrderItems"
import { OrderShipping } from "./OrderShipping"
import { NotFound } from "./NotFound"
import "./OrderDrawerRoute.css"

export function OrderDrawerRoute() {
  const { orderNumber } = useParams()
  const navigate = useNavigate()
  const drawerCtx = useContext(DrawerContext)
  const closeUrl = useContext(CloseUrlContext)

  const order = orderNumber ? getOrder(orderNumber) : undefined
  const myDepth = drawerCtx.depth
  const myBasePath = `${drawerCtx.basePath}/order/${orderNumber}`

  return (
    <DrawerContext.Provider value={{ depth: myDepth + 1, basePath: myBasePath }}>
      <Drawer
        isOpen={true}
        onClose={() => navigate(closeUrl)}
        title={order ? `Order ${order.orderNumber}` : "Order"}
        offsetIndex={myDepth}
      >
        <div data-testid="order-drawer-content" className="order-drawer-content">
          <Tabs
            items={[
              { label: "General Info", to: `${myBasePath}/general-info`, testId: "tab-order-general" },
              { label: "Items", to: `${myBasePath}/items`, testId: "tab-order-items" },
              { label: "Shipping", to: `${myBasePath}/shipping`, testId: "tab-order-shipping" },
            ]}
          />
          {order ? (
            <Routes>
              <Route index element={<Navigate to="general-info" replace />} />
              <Route path="general-info/*" element={<OrderGeneralInfo />} />
              <Route path="items/*" element={<OrderItems />} />
              <Route path="shipping" element={<OrderShipping />} />
            </Routes>
          ) : (
            <NotFound message="Order not found" />
          )}
        </div>
      </Drawer>
    </DrawerContext.Provider>
  )
}
