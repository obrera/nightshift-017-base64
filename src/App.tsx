import { useMemo, useState } from 'react'
import './App.css'

function decodeBase64(value: string): string {
  if (value.trim() === '') {
    return '—'
  }

  try {
    return atob(value)
  } catch {
    return '⚠️ Invalid Base64 input'
  }
}

function encodeBase64(value: string): string {
  if (value === '') {
    return ''
  }

  return btoa(value)
}

export default function App() {
  const [plainText, setPlainText] = useState('hello nightshift')
  const [base64Text, setBase64Text] = useState('')

  const encoded = useMemo(() => encodeBase64(plainText), [plainText])
  const decoded = useMemo(() => decodeBase64(base64Text), [base64Text])

  return (
    <main className="app">
      <h1>Base64 Buddy</h1>
      <p>Encode and decode Base64 right in your browser.</p>

      <section className="layout">
        <article className="card">
          <h2>Text → Base64</h2>
          <textarea
            onChange={(event) => {
              setPlainText(event.target.value)
            }}
            rows={6}
            value={plainText}
          />
          <output>{encoded || '—'}</output>
        </article>

        <article className="card">
          <h2>Base64 → Text</h2>
          <textarea
            onChange={(event) => {
              setBase64Text(event.target.value)
            }}
            placeholder="SGVsbG8gd29ybGQ="
            rows={6}
            value={base64Text}
          />
          <output>{decoded}</output>
        </article>
      </section>
    </main>
  )
}
