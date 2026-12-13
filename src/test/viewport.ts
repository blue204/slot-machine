export const PHONE_QUERY = '(width < 768px)'

let phone = false

export function givenPhone() {
  phone = true
}

export function resetViewport() {
  phone = false
}

export const isPhone = () => phone
