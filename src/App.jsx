import { useState } from 'react'
import DigitBox from './components/DigitBox.jsx'
import { moveItem } from './utils/reorder.js'

export default function App() {
  const [digits, setDigits] = useState([0, 1, 2, 3, 4, 5, 6, 7, 8, 9])
  const [draggedIndex, setDraggedIndex] = useState(null)
  const [dragOverIndex, setDragOverIndex] = useState(null)

  const handleDragStart = (e, index) => {
    setDraggedIndex(index)
    // Firefox only starts a drag when some data is set.
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', String(index))
  }

  // preventDefault marks the box as a valid drop target.
  const handleDragOver = (e, index) => {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
    if (dragOverIndex !== index) setDragOverIndex(index)
  }

  const handleDrop = (e, index) => {
    e.preventDefault()
    if (draggedIndex !== null && draggedIndex !== index) {
      setDigits((prev) => moveItem(prev, draggedIndex, index))
    }
    handleDragEnd()
  }

  const handleDragEnd = () => {
    setDraggedIndex(null)
    setDragOverIndex(null)
  }

  return (
    <main className="app card">
      <header className="header">
        <h1 className="title">Drag &amp; Drop Digits</h1>
        <p className="muted">Drag the boxes to reorder the digits 0–9.</p>
      </header>

      <div className="grid">
        {digits.map((digit, index) => (
          <DigitBox
            key={digit}
            digit={digit}
            isDragging={draggedIndex === index}
            isOver={dragOverIndex === index && draggedIndex !== index}
            onDragStart={(e) => handleDragStart(e, index)}
            onDragOver={(e) => handleDragOver(e, index)}
            onDrop={(e) => handleDrop(e, index)}
            onDragEnd={handleDragEnd}
          />
        ))}
      </div>

      <footer className="footer muted">Tip: Try reordering to make 0123456789 or reverse it!</footer>
    </main>
  )
}
