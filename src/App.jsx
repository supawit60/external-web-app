import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  
  useEffect(() => {
    document.cookie = 'cookie=/.,mnbvcxz'
  }, [])

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div className='grp'>
          <div style={{ paddingRight: '20px' }}>
            <button
              type="button"
              className="counter"
              onClick={() => sessionStorage.setItem('session', '123456789')}
            >
              session storage
            </button>
          </div>

          <div style={{ paddingRight: '20px' }}>
            <button
              type="button"
              className="counter"
              onClick={() => localStorage.setItem('local', 'asdfghjkl;')}
            >
              local storage
            </button>
          </div>

          <div style={{ paddingRight: '20px' }}>
            <button
              type="button"
              className="counter"
              onClick={() => document.cookie = 'new_cookie=popopopopopopopopo'}
            >
              cookie
            </button>
          </div>
        </div>
      </section>
    </>
  )
}

export default App
