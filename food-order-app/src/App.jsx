import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FoodList from './components/FoodList/FoodList'
import Header from './components/Header/Header'
import AddToCardContextProvider from './assets/context/AddToCardContextPeovider'
import Cart from './components/Cart/Cart'
import Form from './components/Form/Form'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <AddToCardContextProvider>
        <Header />
        <FoodList />
        
      </AddToCardContextProvider>
    </>
  )
}

export default App
