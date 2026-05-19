const VISIBLE_LOCAL_CHARS = 4

export function maskEmail(email: string) {
  const atIndex = email.indexOf('@')
  if (atIndex <= 0) return email
  const local = email.slice(0, atIndex)
  const domain = email.slice(atIndex)
  if (local.length <= VISIBLE_LOCAL_CHARS) return `${local}${domain}`
  const visible = local.slice(0, VISIBLE_LOCAL_CHARS)
  const masked = '*'.repeat(local.length - VISIBLE_LOCAL_CHARS)
  return `${visible}${masked}${domain}`
}
