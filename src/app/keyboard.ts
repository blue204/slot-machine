export const isTextEntry = (target: EventTarget | null) =>
  target instanceof HTMLElement && target.closest('input, select, textarea') !== null

export const isTextEntryOrButton = (target: EventTarget | null) =>
  target instanceof HTMLElement && target.closest('button, input, select, textarea') !== null
