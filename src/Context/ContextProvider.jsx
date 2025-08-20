import React, { useEffect, useState } from 'react'
import CreateContext from './CreateContext'

const themes = {
  theme1: {
    name: 'Theme 1',
    className: 'theme1',
    font: 'font-sans',
    bg:"bg-gray",
    text:"text-black",
  },
  theme2: {
    name: 'Theme 2',
    className: 'theme2',
    font: 'font-serif',
    bg:"bg-pink-300",
    text:"text-pink-300",
  },
  theme3: {
    name: 'Theme 3',
    className: 'theme3',
    font: 'font-pacifico',
    bg:"bg-green-300",
    text:"text-green-300"
  },
};

const ContextProvider = ({ children }) => {
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'theme1');

  useEffect(() => {
    localStorage.setItem('theme', theme);
  }, [theme]);

  return (
    <CreateContext.Provider value={{ theme, setTheme }}>
      <div className={`${themes[theme].className} ${themes[theme].font} ${themes[theme].bg} min-h-screen`}>{children}</div>
    </CreateContext.Provider>
  );
};

export default ContextProvider;