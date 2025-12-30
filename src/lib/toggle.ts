type Toggle = {
  arr: []
}

export const toggleItems = (items, newItem) => {
  let newItems = []

  const isItems = items.some((item) => item.id === newItem.id)

  if (isItems) {
    const newItemsFiltered = items.filter((item) => item.id !== newItem.id)
    newItems = [newItemsFiltered]
  } else {
    newItems = [...items, ...newItem]
  }

  return newItems
}
