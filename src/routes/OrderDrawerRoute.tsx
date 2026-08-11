import { useParams, useNavigate, useLocation, Outlet } from "react-router"
import { getOrder } from "../data/mock"
import { Drawer } from "../components/Drawer"
import { Tabs } from "../components/Tabs"
import { NotFound } from "./NotFound"
import "./OrderDrawerRoute.css"

export interface OrderDrawerRouteProps {
  depth: number
}

export function OrderDrawerRoute({ depth }: OrderDrawerRouteProps) {
  const { productId } = useParams()
  const navigate = useNavigate()
  const { pathname } = useLocation()

  // Strip the prefix `/product/{productId}/orders/`
  const tail = pathname.replace(/^\/product\/[^/]+\/orders\//, "")
  // Split on `/associated-order/`:
  // parts[0] = "ORD-001/general-info"  (depth 1's order + tab)
  // parts[1] = "ORD-002/general-info"  (depth 2's order + tab)
  // parts[2] = "ORD-003/items"          (depth 3's order + tab)
  const parts = tail.split("/associated-order/")
  const currentOrderNumber = parts[depth - 1].split("/")[0]

  const order = currentOrderNumber ? getOrder(currentOrderNumber) : undefined

  const closeUrl =
    depth === 1
      ? `/product/${productId}/orders`
      : pathname
          .replace(/\/associated-order\/[^/]+\/[^/]+$/, "")
          .replace(/\/(general-info|items|shipping)$/, "/general-info")

  const offsetIndex = depth

  if (!order || order.productId !== productId) {
    return (
      <Drawer
        isOpen={true}
        onClose={() => navigate(closeUrl)}
        title="Order"
        offsetIndex={offsetIndex}
      >
        <NotFound message="Order not found" />
      </Drawer>
    )
  }

  return (
    <Drawer
      isOpen={true}
      onClose={() => navigate(closeUrl)}
      title={`Order ${order.orderNumber}`}
      offsetIndex={offsetIndex}
    >
      <div data-testid="order-drawer-content" className="order-drawer-content">
        <Tabs
          items={[
            { label: "General Info", to: "general-info", testId: "tab-order-general" },
            { label: "Items", to: "items", testId: "tab-order-items" },
            { label: "Shipping", to: "shipping", testId: "tab-order-shipping" },
          ]}
        />
        <Outlet />
      </div>
    </Drawer>
  )
}
