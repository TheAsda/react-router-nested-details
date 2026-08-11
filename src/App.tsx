import { Routes, Route, Navigate } from "react-router"
import { AppShell } from "./routes/AppShell"
import { ProductDrawerRoute } from "./routes/ProductDrawerRoute"
import { ProductGeneralInfo } from "./routes/ProductGeneralInfo"
import { ProductOrders } from "./routes/ProductOrders"
import { OrderDrawerRoute } from "./routes/OrderDrawerRoute"
import { OrderGeneralInfo } from "./routes/OrderGeneralInfo"
import { OrderItems } from "./routes/OrderItems"
import { OrderShipping } from "./routes/OrderShipping"

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={null} />
        <Route path="product/:productId" element={<ProductDrawerRoute />}>
          <Route index element={<Navigate to="general-info" replace />} />
          <Route path="general-info" element={<ProductGeneralInfo />} />
          <Route path="orders" element={<ProductOrders />}>
            <Route index element={null} />
            {/* Level 1 order drawer */}
            <Route path=":orderNumber" element={<OrderDrawerRoute depth={1} />}>
              <Route index element={<Navigate to="general-info" replace />} />
              <Route path="general-info" element={<OrderGeneralInfo depth={1} />}>
                {/* Level 2 associated drawer */}
                <Route path="associated-order/:assocNumber" element={<OrderDrawerRoute depth={2} />}>
                  <Route index element={<Navigate to="general-info" replace />} />
                  <Route path="general-info" element={<OrderGeneralInfo depth={2} />}>
                    {/* Level 3 */}
                    <Route path="associated-order/:assocNumber" element={<OrderDrawerRoute depth={3} />}>
                      <Route index element={<Navigate to="general-info" replace />} />
                      <Route path="general-info" element={<OrderGeneralInfo depth={3} />}>
                        {/* Level 4 */}
                        <Route path="associated-order/:assocNumber" element={<OrderDrawerRoute depth={4} />}>
                          <Route index element={<Navigate to="general-info" replace />} />
                          <Route path="general-info" element={<OrderGeneralInfo depth={4} />}>
                            {/* Level 5 (terminal) */}
                            <Route path="associated-order/:assocNumber" element={<OrderDrawerRoute depth={5} />}>
                              <Route index element={<Navigate to="general-info" replace />} />
                              <Route path="general-info" element={<OrderGeneralInfo depth={5} />} />
                              <Route path="items" element={<OrderItems depth={5} />} />
                              <Route path="shipping" element={<OrderShipping depth={5} />} />
                            </Route>
                          </Route>
                          <Route path="items" element={<OrderItems depth={4} />} />
                          <Route path="shipping" element={<OrderShipping depth={4} />} />
                        </Route>
                      </Route>
                      <Route path="items" element={<OrderItems depth={3} />} />
                      <Route path="shipping" element={<OrderShipping depth={3} />} />
                    </Route>
                  </Route>
                  <Route path="items" element={<OrderItems depth={2} />} />
                  <Route path="shipping" element={<OrderShipping depth={2} />} />
                </Route>
              </Route>
              <Route path="items" element={<OrderItems depth={1} />} />
              <Route path="shipping" element={<OrderShipping depth={1} />} />
            </Route>
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
