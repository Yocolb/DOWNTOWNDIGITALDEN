"use client"

import { Trash2 } from "lucide-react"

export function DeleteButton({
  action,
  id,
  className,
}: {
  action: (fd: FormData) => Promise<void>
  id: string
  className?: string
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm("Delete this? This can't be undone.")) e.preventDefault()
      }}
    >
      <input type="hidden" name="id" value={id} />
      <button
        type="submit"
        aria-label="Delete"
        className={
          className ??
          "inline-flex size-8 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive"
        }
      >
        <Trash2 size={16} />
      </button>
    </form>
  )
}
