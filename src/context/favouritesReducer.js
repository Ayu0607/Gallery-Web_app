export const ACTIONS = {
  TOGGLE_FAVOURITE: 'TOGGLE_FAVOURITE',
  LOAD_FROM_STORAGE: 'LOAD_FROM_STORAGE',
}

export function favouritesReducer(state, action) {
  switch (action.type) {
    case ACTIONS.LOAD_FROM_STORAGE: {
      return new Set(action.payload)
    }
    case ACTIONS.TOGGLE_FAVOURITE: {
      const next = new Set(state)
      if (next.has(action.payload)) {
        next.delete(action.payload)
      } else {
        next.add(action.payload)
      }
      return next
    }
    default:
      return state
  }
}

export const STORAGE_KEY = 'lumiere_favourites'
