import styles from "./app.module.css"
import { useState, useEffect } from "react"
import { WORDS, type Challenge } from "./utils/words"

import { Header } from "./components/Header"
import { Tip } from "./components/Tip"
import { Letter } from "./components/Letter"
import { Input } from "./components/Input"
import { Button } from "./components/Button"
import { LettersUsed, type LetterUsedProps } from "./components/LettersUsed"

export default function App() {
  const [score, setScore] = useState(0) // agora = tentativas
  const [letter, setLetter] = useState("")
  const [lettersUsed, setLettersUsed] = useState<LetterUsedProps[]>([])
  const [challenge, setChallenge] = useState<Challenge | null>(null)

  const ATTEMPTS_MARGIN = 5

  function endGame(message: string) {
    alert(message)
    startGame(true)
  }

  useEffect(() => {
    if (!challenge) return

    // letras únicas da palavra
    const uniqueLetters = new Set(
      challenge.word.toUpperCase()
    ).size

    // letras corretas já usadas
    const correctLetters = lettersUsed.filter(
      (l) => l.correct
    ).length

    // vitória
    if (correctLetters === uniqueLetters) {
      endGame("Você venceu!")
      return
    }

    // derrota
    const attemptLimit = challenge.word.length + ATTEMPTS_MARGIN
    if (score >= attemptLimit) {
      endGame("Você perdeu!")
    }
  }, [score, lettersUsed, challenge])

  function startGame(resetScore = false) {
    const index = Math.floor(Math.random() * WORDS.length)
    const randomWord = WORDS[index]

    console.log(randomWord)

    setChallenge(randomWord)
    setLetter("")
    setLettersUsed([])

    if (resetScore) {
      setScore(0)
    }
  }

  function handleConfirm() {
    if (!letter.trim() || !challenge) {
      return alert("Digite uma letra")
    }

    const value = letter.toUpperCase()

    // verifica se já foi usada
    const exists = lettersUsed.find(
      (used) => used.value.toUpperCase() === value
    )

    if (exists) {
      return alert("Letra já utilizada")
    }

    // verifica se acertou
    const correct = challenge.word
      .toUpperCase()
      .includes(value)

    // salva letra usada
    setLettersUsed((prev) => [
      ...prev,
      { value, correct }
    ])

    // ✅ SEMPRE soma 1 tentativa
    setScore((prev) => prev + 1)

    setLetter("")
  }

  useEffect(() => {
    startGame(true)
  }, [])

  function handleRestartGame() {
    startGame(true)
  }

  return (
    <div className={styles.container}>
      <Header
        current={score}
        max={challenge ? challenge.word.length + ATTEMPTS_MARGIN : 0}
        onRestart={handleRestartGame}
      />

      <Tip tip={challenge?.tip || ""} />

      <div className={styles.word}>
        {challenge?.word.split("").map((char, index) => {
          const wasUsed = lettersUsed.find(
            (l) =>
              l.value.toUpperCase() === char.toUpperCase() && l.correct
          )

          return (
            <Letter
              key={index}
              value={wasUsed ? char : ""}
            />
          )
        })}
      </div>

      <h4>Palpite</h4>

      <div className={styles.guess}>
        <Input
          autoFocus
          maxLength={1}
          placeholder="?"
          value={letter}
          onChange={(e) => setLetter(e.target.value)}
        />

        <Button title="Confirmar" onClick={handleConfirm} />
      </div>

      <LettersUsed data={lettersUsed} />
    </div>
  )
}