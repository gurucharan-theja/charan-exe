import { useEffect, useState } from 'react'

export default function useTypewriter(
  words,
  { typeMs = 70, deleteMs = 35, pauseMs = 1400 } = {},
) {
  const [text, setText] = useState('')
  const [index, setIndex] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [reduced] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    if (reduced) return

    const word = words[index]
    const finishedTyping = !deleting && text === word
    const finishedDeleting = deleting && text === ''

    let delay = deleting ? deleteMs : typeMs
    if (finishedTyping) delay = pauseMs
    if (finishedDeleting) delay = 300

    const id = setTimeout(() => {
      if (finishedTyping) {
        setDeleting(true)
      } else if (finishedDeleting) {
        setDeleting(false)
        setIndex((index + 1) % words.length)
      } else {
        setText(word.slice(0, text.length + (deleting ? -1 : 1)))
      }
    }, delay)

    return () => clearTimeout(id)
  }, [text, deleting, index, words, typeMs, deleteMs, pauseMs, reduced])

  return reduced ? words[0] : text
}