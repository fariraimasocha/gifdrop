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
        'group relative flex w-full cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-border bg-background px-6 py-8 text-center outline-none transition-colors',
        'hover:border-foreground focus-visible:border-foreground',
        dragging && 'border-foreground bg-brand-soft',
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
      {/* icon at its drawn size inside a tinted circle, so it doesn't out-shout the text */}
      <span className={cn('grid size-12 place-items-center rounded-full bg-brand-soft text-mint-ink transition', dragging && 'scale-110')}>
        <PixelarticonsImagePlus className="size-6" />
      </span>
      <p className="mt-2 font-semibold">{dragging ? 'Drop it' : 'Drop the drama here.'}</p>
      <p className="text-sm text-muted-foreground">
        <span className="pointer-coarse:hidden">Drag in a video or GIF, paste one, or click to choose.</span>
        <span className="hidden pointer-coarse:inline">Pick a video or GIF from your phone.</span>
      </p>
      <span className="mt-2 rounded-full border border-input bg-card px-4 py-2 text-sm font-semibold transition-colors group-hover:border-foreground">Choose video or GIF</span>
      <p className="text-xs text-muted-foreground">MP4 or GIF, up to 25 MB</p>
    </div>
  )
}
