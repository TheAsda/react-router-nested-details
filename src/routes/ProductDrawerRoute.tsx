import { Routes, Route, Navigate, useNavigate, useParams } from "react-router"
import { useContext } from "react"
import { Drawer } from "../components/Drawer"
import { Tabs } from "../components/Tabs"
import { DrawerContext, CloseUrlContext } from "../contexts/DrawerNav"
import { getProduct } from "../data/mock"
import { ProductGeneralInfo } from "./ProductGeneralInfo"
import { ProductOrders } from "./ProductOrders"
import { NotFound } from "./NotFound"

export function ProductDrawerRoute() {
  const { productId } = useParams()
  const navigate = useNavigate()
  const drawerCtx = useContext(DrawerContext)
  const closeUrl = useContext(CloseUrlContext)

  const product = productId ? getProduct(productId) : undefined
  const myDepth = drawerCtx.depth
  const myBasePath = `${drawerCtx.basePath}/product/${productId}`

  return (
    <DrawerContext.Provider value={{ depth: myDepth + 1, basePath: myBasePath }}>
      <Drawer
        isOpen={true}
        onClose={() => navigate(closeUrl)}
        title={product?.name ?? "Product"}
        offsetIndex={myDepth}
      >
        <Tabs
          items={[
            { label: "General Info", to: `${myBasePath}/general-info`, testId: "tab-product-general" },
            { label: "Orders", to: `${myBasePath}/orders`, testId: "tab-product-orders" },
          ]}
        />
        {product ? (
          <Routes>
            <Route index element={<Navigate to="general-info" replace />} />
            <Route path="general-info" element={<ProductGeneralInfo />} />
            <Route path="orders/*" element={<ProductOrders />} />
          </Routes>
        ) : (
          <NotFound message="Product not found" />
        )}
      </Drawer>
    </DrawerContext.Provider>
  )
}
