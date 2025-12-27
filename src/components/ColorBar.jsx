import React, { useState, useEffect } from 'react'

const COLORS = [
  { name: 'Red', value: 'red' },
  { name: 'Green', value: 'green' },
  { name: 'Blue', value: 'blue' },
  { name: 'Yellow', value: 'yellow' },
  { name: 'Purple', value: 'purple' },
  { name: 'Orange', value: 'orange' },
  { name: 'Pink', value: 'pink' },
  { name: 'White', value: 'white' },
  { name: 'Grey', value: 'grey' },
  { name: 'Black', value: 'black' }
]

const ColorBar = () => {
  const [color, setColor] = useState('white')

  // React-controlled side effect
  useEffect(() => {
    document.body.style.backgroundColor = color
  }, [color])

  return (
    <div className="relative h-screen w-full">
      <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-2 p-3 rounded-lg shadow-lg border-2 border-black">
        {COLORS.map((c) => (
          <button
            key={c.value}
            onClick={() => setColor(c.value)}
            className={`py-1 px-2 rounded ${
              c.value === 'black' ? 'text-white' : ''
            }`}
            style={{ backgroundColor: c.value }}
          >
            {c.name}
          </button>
        ))}
      </div>
    </div>
  )
}

export default ColorBar
