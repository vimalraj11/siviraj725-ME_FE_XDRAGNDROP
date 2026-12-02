/**
 * Moves the item at `from` to `to` and shifts everything in between by one place
 * (a shift, not a swap). Returns a new array.
 */
export function moveItem(list, from, to) {
  const next = [...list]
  const [item] = next.splice(from, 1)
  next.splice(to, 0, item)
  return next
}
