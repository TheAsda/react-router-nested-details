import { NavLink } from "react-router"
import "./Tabs.css"

export interface TabItem {
  label: string
  to: string
  testId: string
}

export interface TabsProps {
  items: TabItem[]
}

export function Tabs({ items }: TabsProps) {
  return (
    <nav className="tabs" data-testid="tabs">
      {items.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          end
          data-testid={item.testId}
          className={({ isActive }) => `tab-link ${isActive ? "active" : ""}`}
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}
