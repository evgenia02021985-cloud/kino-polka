import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useUser = create(persist((set) => ({
  name: '',
  lists: {},
  login: name => set({ name }),
  logout: () => set({ name: '' }),
  toggle: id => set(({ name, lists }) => {
    const ids = Object.hasOwn(lists, name) ? lists[name] : []
    const next = ids.includes(id) ? ids.filter(item => item !== id) : [...ids, id]
    return { lists: { ...lists, [name]: next } }
  }),
  clear: () => set(({ name, lists }) => ({ lists: { ...lists, [name]: [] } }))
}), { name: 'kinopolka' }))
