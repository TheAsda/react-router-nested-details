import { createContext } from "react"

export interface DrawerContextValue {
  depth: number
  basePath: string
}

export const DrawerContext = createContext<DrawerContextValue>({
  depth: 0,
  basePath: "",
})

export const CloseUrlContext = createContext("/")
