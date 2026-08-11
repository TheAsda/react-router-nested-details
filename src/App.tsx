import { Routes, Route, Navigate } from "react-router"
import { AppShell } from "./routes/AppShell"
import { ProductDrawerRoute } from "./routes/ProductDrawerRoute"

export default function App() {
  return (
    <Routes>
      <Route element={<AppShell />}>
        <Route index element={null} />
        <Route path="product/:productId/*" element={<ProductDrawerRoute />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  )
}
