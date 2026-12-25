// Adapted from opensourceui.in "File Upload Field" (MIT, Bidyut Kundu).
import { useRef, useState } from 'react'
import { PixelarticonsImagePlus } from '#/components/icons/pixelarticons/image-plus'
import { cn } from '#/lib/utils'

export const ACCEPT = 'image/gif,video/mp4'

export function DropZone({ onFile, disabled }: { onFile: (f: File) => void; disabled?: boolean }) {
  const input = useRef<HTMLInputElement>(null)
  const [dragging, setDragging] = useState(false)
  const pick = (list?: FileList | null) => list?.[0] && onFile(list[0])

  return (
    <div
      role="button"
      tabIndex={disabled ? -1 : 0}
      aria-label="Drop a GIF or video, or press Enter to choose one"
      aria-disabled={disabled || undefined}
      onClick={() => !disabled && input.current?.click()}
      onKeyDown={(e) => {
        if (!disabled && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault()
          input.current?.click()
        }
      }}
      onDragOver={(e) => {
        e.preventDefault()
        if (!disabled) setDragging(true)
      }}
      onDragLeave={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setDragging(false)
      }}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        if (!disabled) pick(e.dataTransfer.files)
      }}
      className={cn(
        'group relative flex w-full cursor-pointer items-center gap-3 rounded-[1.35rem] border border-dashed border-[#d6d6d6] bg-transparent px-3 py-3 text-left outline-none transition-[background-color,border-color] duration-200',
        'hover:border-transparent hover:bg-muted focus-visible:border-foreground/30',
        dragging && 'border-brand bg-brand-soft',
        disabled && 'pointer-events-none opacity-50',
      )}
    >
      <input
        ref={input}
        type="file"
        accept={ACCEPT}
        className="sr-only"
        tabIndex={-1}
        onChange={(e) => {
          pick(e.target.files)
          e.target.value = ''
        }}
      />
      {/* icon at its drawn size inside a coloured tile, so it doesn't out-shout the text */}
      <span className={cn('chip grid size-11 shrink-0 -rotate-3 place-items-center rounded-[0.9rem] transition-transform duration-200', dragging && 'scale-110 rotate-0')}>
        <PixelarticonsImagePlus className="size-5" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block font-bold">{dragging ? 'Drop it!' : 'Or drop the drama here'}</span>
        <span className="block text-sm text-muted-foreground">
          <span className="pointer-coarse:hidden">A video or GIF, up to 25 MB</span>
          <span className="hidden pointer-coarse:inline">Pick a video or GIF from your phone</span>
        </span>
      </span>
      <span className="shrink-0 rounded-[0.9rem] bg-muted px-3.5 py-2 text-sm font-semibold text-muted-foreground transition-colors group-hover:bg-card group-hover:text-foreground">Choose</span>
    </div>
  )
}
