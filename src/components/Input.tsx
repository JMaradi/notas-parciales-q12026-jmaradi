import React from 'react'

interface Props {
  label: string
  value: number
  onChange: (value: number) => void
  max: number
}

const Input: React.FC<Props> = ({ label, value, onChange, max }) => {
  return (
    <div className="mb-4">
      <label className="block font-medium mb-1">{label} Max: {max} pts</label>
      <input
        type="number"
        className="border rounded px-2 py-1 w-full"
        min={0}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <div>{value} - {max}</div>
    </div>
  )
}

export default Input