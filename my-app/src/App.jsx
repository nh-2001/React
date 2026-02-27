import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FeatureButton from './components/FeatureButton'
import FEATURE_DATA from './featureDyContenetData'
import Tab from './components/Tab'

function App() {
  const [dyContent, setDyContent] = useState()

  const featureButtons = ["JSX", "Component", "Props", "Stats"]

  let tabContent = <p>Please click the button.</p>

  if (dyContent){
    tabContent=<div>
          <h1>{FEATURE_DATA[dyContent].title}</h1>
          <p>{FEATURE_DATA[dyContent].description}</p>
          Dynamic content: {dyContent}
        </div>
  }

  const handleSelect = (content) => {
    setDyContent(content)
  }

  return (
    <>
      <Tab featureButtons={featureButtons.map((btn) => <FeatureButton key={btn} onClick={() => handleSelect(btn)} isActive={dyContent === btn}>{btn}</FeatureButton>)}>{tabContent}</Tab>
    </>
  )
}

export default App
