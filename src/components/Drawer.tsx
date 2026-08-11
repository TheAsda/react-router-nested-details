import { useRef, useEffect, type ReactNode } from "react"
import "./Drawer.css"

export interface DrawerProps {
  isOpen: boolean
  onClose: () => void
  title: string
  /** 0 = bottom drawer, 1+ = nested; controls cascade + backdrop */
  offsetIndex?: number
  children: ReactNode
}

export function Drawer({ isOpen, onClose, title, offsetIndex = 0, children }: DrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const titleId = `drawer-title-${offsetIndex}`

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (isOpen) {
      if (dialog.open) return
      const open = () => {
        try {
          dialog.showModal()
        } catch {
        }
      }
      if (offsetIndex > 0) {
        const timer = window.setTimeout(open, offsetIndex)
        return () => window.clearTimeout(timer)
      }
      open()
    } else {
      if (!dialog.open) return
      dialog.close()
    }
  }, [isOpen, offsetIndex])

  useEffect(() => {
    const dialog = dialogRef.current
    return () => {
      dialog?.close()
    }
  }, [])

  // ESC key handler — cancel event fires on ESC, prevent default to allow our onClose
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleCancel = (e: Event) => {
      e.preventDefault()
      onClose()
    }
    dialog.addEventListener("cancel", handleCancel)
    return () => dialog.removeEventListener("cancel", handleCancel)
  }, [onClose])

  // Backdrop click handler — dialog is full-viewport, so clicks outside the
  // panel have e.target === dialogRef.current
  const handleDialogClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    if (e.target === dialogRef.current) {
      onClose()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="drawer-dialog"
      data-level={String(offsetIndex)}
      data-testid={`drawer-level-${offsetIndex}`}
      onClick={handleDialogClick}
      aria-labelledby={titleId}
    >
      <div
        className="drawer-panel"
        style={{ "--offset": String(offsetIndex) } as React.CSSProperties}
      >
        <header className="drawer-header">
          <h2 id={titleId} className="drawer-title">{title}</h2>
          <button
            className="drawer-close"
            data-testid="drawer-close"
            aria-label="Close drawer"
            onClick={onClose}
            type="button"
          >
            ✕
          </button>
        </header>
        <div className="drawer-content">{children}</div>
      </div>
    </dialog>
  )
}
