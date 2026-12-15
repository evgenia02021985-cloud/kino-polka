import { useUser } from '../store/user'

const empty = []
export function useFavorites() {
  return useUser(state => Object.hasOwn(state.lists, state.name) ? state.lists[state.name] : empty)
}
