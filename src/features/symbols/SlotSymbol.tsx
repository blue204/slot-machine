import type { SymbolId } from '../../contract/symbols'
import { symbolHref } from './SymbolSprite'

export function SlotSymbol({ id, className }: { id: SymbolId; className?: string | undefined }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden focusable="false">
      <use href={symbolHref(id)} />
    </svg>
  )
}
