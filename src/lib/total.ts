type SumFn = <T>(a: number, b: T) => number

const sum = (a: number, b: number) => a + b

export const getTotalSumm = <T>(array: T[], sumFn: SumFn = sum) =>
  array.reduce((summ, element) => sumFn(summ, element), 0)
