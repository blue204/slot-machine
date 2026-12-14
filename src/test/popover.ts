const OPEN = 'data-popover-open'

export function installPopover() {
  const style = document.createElement('style')
  style.textContent = `[popover][${OPEN}] { display: block; }`
  document.head.append(style)

  document.addEventListener('click', (event) => {
    if (!(event.target instanceof Element)) return
    const invoker = event.target.closest('[popovertarget]')
    const target = invoker && document.getElementById(invoker.getAttribute('popovertarget')!)
    target?.toggleAttribute(OPEN)
  })
}

export function hideAllPopovers() {
  document.querySelectorAll(`[${OPEN}]`).forEach((popover) => popover.removeAttribute(OPEN))
}
