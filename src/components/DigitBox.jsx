export default function DigitBox({ digit, isDragging, isOver, onDragStart, onDragOver, onDrop, onDragEnd }) {
  const classes = ['box']
  if (isDragging) classes.push('box-dragging')
  if (isOver) classes.push('box-over')

  return (
    <div
      className={classes.join(' ')}
      draggable={true}
      onDragStart={onDragStart}
      onDragOver={onDragOver}
      onDrop={onDrop}
      onDragEnd={onDragEnd}
    >
      {digit}
    </div>
  )
}
