import { useParams, useNavigate, Outlet } from "react-router"
import { getProduct } from "../data/mock"
import { Drawer } from "../components/Drawer"
import { Tabs } from "../components/Tabs"
import { NotFound } from "./NotFound"

export function ProductDrawerRoute() {
  const { productId } = useParams()
  const navigate = useNavigate()
  const product = productId ? getProduct(productId) : undefined

  if (!product) {
    return (
      <Drawer
        isOpen={true}
        onClose={() => navigate("/")}
        title="Product"
        offsetIndex={0}
      >
        <NotFound message="Product not found" />
      </Drawer>
    )
  }

  return (
    <Drawer
      isOpen={true}
      onClose={() => navigate("/")}
      title={product.name}
      offsetIndex={0}
    >
      <Tabs
        items={[
          { label: "General Info", to: "general-info", testId: "tab-product-general" },
          { label: "Orders", to: "orders", testId: "tab-product-orders" },
        ]}
      />
      <Outlet />
    </Drawer>
  )
}
