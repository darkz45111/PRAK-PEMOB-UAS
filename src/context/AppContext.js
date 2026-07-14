import React, { createContext, useContext, useReducer } from 'react';

const AppContext = createContext(null);

const initialState = {
  user: null,
  isAuthenticated: false,
  wishlist: [],
  purchases: [],
};

function appReducer(state, action) {
  switch (action.type) {
    case 'LOGIN':
      return { ...state, user: action.payload, isAuthenticated: true };
    case 'LOGOUT':
      return { ...initialState };
    case 'ADD_TO_WISHLIST': {
      const alreadyIn = state.wishlist.some((p) => p.id === action.payload.id);
      if (alreadyIn) return state;
      return { ...state, wishlist: [...state.wishlist, action.payload] };
    }
    case 'REMOVE_FROM_WISHLIST':
      return { ...state, wishlist: state.wishlist.filter((p) => p.id !== action.payload) };
    case 'CLEAR_WISHLIST':
      return { ...state, wishlist: [] };
    case 'ADD_PURCHASE':
      return {
        ...state,
        purchases: [
          {
            id: Date.now(),
            product: action.payload,
            date: new Date().toISOString(),
            status: 'Diproses',
          },
          ...state.purchases,
        ],
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);
  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}