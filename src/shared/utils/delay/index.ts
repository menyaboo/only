const delay = <T,>(ms: number): Promise<T> =>
  new Promise<T>(resolve => setTimeout(resolve, ms))

export {
  delay
}