import { useState, useEffect } from 'react'

const mapShelves = (shelf, fn) => ({ ...shelf, shelves: shelf.shelves.map(fn) })

function load(initial, key) {
  try {
    const saved = localStorage.getItem(key)
    return saved ? { ...initial, ...JSON.parse(saved) } : initial
  } catch {
    return initial
  }
}

export function useShelf(initial, storageKey) {
  const [shelf, setShelf] = useState(() => load(initial, storageKey))

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(shelf))
    } catch {
      // storage full or blocked: the editor still works, it just won't persist
    }
  }, [shelf, storageKey])

  const addItem = (shelfId, item) =>
    setShelf((s) =>
      mapShelves(s, (sh) =>
        sh.id === shelfId
          ? { ...sh, items: [...sh.items, { id: crypto.randomUUID(), ...item }] }
          : sh,
      ),
    )

  const updateItem = (itemId, changes) =>
    setShelf((s) =>
      mapShelves(s, (sh) => ({
        ...sh,
        items: sh.items.map((it) => (it.id === itemId ? { ...it, ...changes } : it)),
      })),
    )

  const removeItem = (itemId) =>
    setShelf((s) =>
      mapShelves(s, (sh) => ({ ...sh, items: sh.items.filter((it) => it.id !== itemId) })),
    )

  const moveItem = (itemId, dir) => 
      setShelf((s) => 
      mapShelves(s, (sh) => {
          const i = sh.items.findIndex((it) => it.id === itemId)
          const j = i + dir
          if (i === -1 || j < 0 || j >= sh.items.length) return sh
          const items = [...sh.items]
          const [moved] = items.splice(i, 1)
          items.splice(j, 0, moved)
          return { ...sh, items}
      }),
    )

  const moveItemShelf = (itemId, dir) =>
    setShelf((s) => {
      const from = s.shelves.findIndex((sh) => sh.items.some((it) => it.id === itemId))
      const to = from + dir
      if (from === -1 || to < 0 || to >= s.shelves.length) return s
      const item = s.shelves[from].items.find((it) => it.id === itemId)
      return {
        ...s,
        shelves: s.shelves.map((sh, i) => {
          if (i === from) return { ...sh, items: sh.items.filter((it) => it.id !== itemId) }
          if (i === to) return { ...sh, items: [...sh.items, item] }
          return sh
        }),
      }
    })
  
  const addShelf = () =>
    setShelf((s) => ({
      ...s,
      shelves: [...s.shelves, { id: crypto.randomUUID(), items: [] }],
    }))


  const removeShelf = (shelfId) =>
    setShelf((s) => ({ ...s, shelves: s.shelves.filter((sh) => sh.id !== shelfId)}))


  const updateShelf = (changes) => setShelf((s) => ({ ...s, ...changes}))

  return { shelf, addItem, updateItem, removeItem, moveItem, addShelf, updateShelf, removeShelf, moveItemShelf}
}