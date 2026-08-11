import { Outlet } from "react-router"
import { ProductsTable } from "../components/ProductsTable"

export function AppShell() {
  return (
    <>
      <main data-testid="products-table-area">
        <ProductsTable />
      </main>
      <Outlet />
    </>
  )
}
