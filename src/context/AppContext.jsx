import React, { createContext, useContext, useReducer } from 'react';

const AppContext = createContext();

const initialState = {
  user: {
    userId: null,
    email: '',
    firstName: '',
    lastName: '',
    kycStatus: 'pending',
    totalEarnings: 0,
    isOnboarded: false,
  },
  dataPoints: [],
  transactions: [],
  activeRequests: [],
  currentView: 'dashboard',
};

function appReducer(state, action) {
  switch (action.type) {
    case 'SET_USER':
      return { ...state, user: { ...state.user, ...action.payload } };
    case 'ADD_DATA_POINT':
      return { ...state, dataPoints: [...state.dataPoints, action.payload] };
    case 'UPDATE_DATA_POINT':
      return {
        ...state,
        dataPoints: state.dataPoints.map(dp =>
          dp.dataPointId === action.payload.dataPointId ? { ...dp, ...action.payload } : dp
        ),
      };
    case 'ADD_TRANSACTION':
      return { ...state, transactions: [...state.transactions, action.payload] };
    case 'SET_ACTIVE_REQUESTS':
      return { ...state, activeRequests: action.payload };
    case 'SET_VIEW':
      return { ...state, currentView: action.payload };
    case 'COMPLETE_ONBOARDING':
      return { ...state, user: { ...state.user, isOnboarded: true } };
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

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
}