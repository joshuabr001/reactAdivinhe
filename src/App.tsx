// import { useState } from 'react'
import styles from "./app.module.css"
import { Header } from "./components/Header"

function App() {
  function handleRestartGame() {
    alert("Reniciar o jogo")
  }
  return (
    <div className={styles.container}>
      <main>
        <Header current={3} max={10} onRestart={handleRestartGame}></Header>
      </main>
    </div>
  )
}

export default App
