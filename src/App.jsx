import { useState, useEffect } from 'react'
import { AppShell } from './components/AppShell'
import { Dashboard } from './components/Dashboard'
import { DataVault } from './components/DataVault'
import { Marketplace } from './components/Marketplace'
import { Earnings } from './components/Earnings'
import { Onboarding } from './components/Onboarding'

function App() {
  const [currentView, setCurrentView] = useState('onboarding')
  const [user, setUser] = useState(null)
  const [userData, setUserData] = useState([])
  const [transactions, setTransactions] = useState([])

  // Check if user has completed onboarding
  useEffect(() => {
    const savedUser = localStorage.getItem('byteplus-user')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
      setCurrentView('dashboard')
    }
  }, [])

  const handleUserCreated = (newUser) => {
    setUser(newUser)
    localStorage.setItem('byteplus-user', JSON.stringify(newUser))
    setCurrentView('dashboard')
  }

  const addDataPoint = (dataPoint) => {
    const newDataPoint = {
      ...dataPoint,
      dataPointId: Date.now().toString(),
      userId: user?.userId,
      permissionLevel: 'private',
      sharedWith: [],
      sharedUntil: null
    }
    setUserData(prev => [...prev, newDataPoint])
  }

  const updateDataPermission = (dataPointId, updates) => {
    setUserData(prev => 
      prev.map(item => 
        item.dataPointId === dataPointId 
          ? { ...item, ...updates }
          : item
      )
    )
  }

  const addTransaction = (transaction) => {
    const newTransaction = {
      ...transaction,
      transactionId: Date.now().toString(),
      userId: user?.userId,
      transactionDate: new Date().toISOString(),
      status: 'completed'
    }
    setTransactions(prev => [...prev, newTransaction])
  }

  if (currentView === 'onboarding') {
    return <Onboarding onUserCreated={handleUserCreated} />
  }

  return (
    <AppShell 
      currentView={currentView} 
      onNavigate={setCurrentView}
      user={user}
    >
      {currentView === 'dashboard' && (
        <Dashboard 
          user={user}
          userData={userData}
          transactions={transactions}
        />
      )}
      {currentView === 'datavault' && (
        <DataVault 
          userData={userData}
          onAddData={addDataPoint}
          onUpdatePermission={updateDataPermission}
        />
      )}
      {currentView === 'marketplace' && (
        <Marketplace 
          userData={userData}
          onTransaction={addTransaction}
        />
      )}
      {currentView === 'earnings' && (
        <Earnings 
          transactions={transactions}
          user={user}
        />
      )}
    </AppShell>
  )
}

export default App