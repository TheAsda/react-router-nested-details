import { Outlet } from "react-router"
import { ProductsTable } from "../components/ProductsTable"

export function AppShell() {
  return (
    <>
      <main data-testid="products-table-area">
        <p className="app-intro">
          URL-driven nested detail drawers using React Router v8 descendant routes.
          Each drawer is self-contained and can nest infinitely.{" "}
          <a href="https://github.com/TheAsda/react-router-nested-details" target="_blank" rel="noopener noreferrer">
            See the full write-up →
          </a>
        </p>
        <ProductsTable />
      </main>
      <Outlet />
    </>
  )
}
