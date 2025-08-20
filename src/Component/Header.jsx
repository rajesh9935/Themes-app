import React, { useContext } from 'react'
import CreateContext  from "../Context/CreateContext"

const themes = {
  theme1: {
    name: 'Theme 1',
    className: 'theme1',
    font: 'font-sans',
    
  },
  theme2: {
    name: 'Theme 2',
    className: 'theme2',
    font: 'font-serif',
  },
  theme3: {
    name: 'Theme 3',
    className: 'theme3',
    font: 'font-pacifico',
  },
};

const Header = () => {
     const { theme, setTheme } = useContext(CreateContext);
  return (
    <header className="fixed top-0 left-0 right-0 bg-white dark:bg-gray-800 shadow-md p-4 flex justify-between items-center z-50">
      <h1 className="text-xl font-bold">My Themed App</h1>
      <select className="p-2 border rounded" value={theme} onChange={(e) => setTheme(e.target.value)}>
        {Object.entries(themes).map(([key, t]) => (
          <option key={key} value={key}>{t.name}</option>
        ))}
      </select>
    </header>
  )
}

export default Header