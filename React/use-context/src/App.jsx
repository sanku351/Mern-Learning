import { createContext, useContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import ChildA from './components/ChildA'

//create context
// export const UserContext = createContext();
export const ThemeContext = createContext();
function App() {
  // const [user, setUser] = useState({name: "Love"})
  const [theme, setTheme] = useState('light')
  return (
    <ThemeContext.Provider value={{theme, setTheme}}>
      <div id='container' style={{backgroundColor:theme==='light'?'beige':'black'}}> 
        <ChildA />
      </div>
    </ThemeContext.Provider>
    // <UserContext.Provider value={user}>
    //   <ChildA />
    // </UserContext.Provider>
  )
}

export default App
