const eqeq = (a: unknown, b: unknown) => a === b

type CompareFn = <T>(a: T, b: T) => boolean

export const toggleValue = <T>(array: Array<T>, value: T, compareFn: CompareFn = eqeq) => {
  const result: Array<T> = []
  let existed = false

  array.forEach((element) => {
    if (compareFn(element, value)) {
      existed = true
    } else {
      result.push(element)
    }
  })

  if (!existed) result.push(value)

  return result
}
