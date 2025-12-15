'use client'

import { useState } from 'react'

interface NumberSelectorProps {
  selectedNumbers: number[]
  onNumbersChange: (numbers: number[]) => void
  min?: number
  max?: number
  maxSelection?: number
}

export default function NumberSelector({
  selectedNumbers,
  onNumbersChange,
  min = 15,
  max = 18,
  maxSelection = 18
}: NumberSelectorProps) {
  const numbers = Array.from({ length: 25 }, (_, i) => i + 1)

  const toggleNumber = (num: number) => {
    if (selectedNumbers.includes(num)) {
      onNumbersChange(selectedNumbers.filter(n => n !== num))
    } else if (selectedNumbers.length < maxSelection) {
      onNumbersChange([...selectedNumbers, num].sort((a, b) => a - b))
    }
  }

  const selectRandom = (count: number) => {
    const available = numbers.filter(n => !selectedNumbers.includes(n))
    const shuffled = [...available].sort(() => Math.random() - 0.5)
    const newNumbers = [...selectedNumbers, ...shuffled.slice(0, count - selectedNumbers.length)]
      .slice(0, count)
      .sort((a, b) => a - b)
    onNumbersChange(newNumbers)
  }

  const clearSelection = () => {
    onNumbersChange([])
  }

  const isValidSelection = selectedNumbers.length >= min && selectedNumbers.length <= max

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600">
          Selecionados: <span className={`font-bold ${isValidSelection ? 'text-green-600' : 'text-red-600'}`}>
            {selectedNumbers.length}
          </span> / {max}
          {!isValidSelection && selectedNumbers.length > 0 && (
            <span className="ml-2 text-red-500">(Mínimo: {min})</span>
          )}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => selectRandom(15)}
            className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
          >
            15 aleatórios
          </button>
          <button
            onClick={() => selectRandom(16)}
            className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
          >
            16 aleatórios
          </button>
          <button
            onClick={() => selectRandom(17)}
            className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
          >
            17 aleatórios
          </button>
          <button
            onClick={() => selectRandom(18)}
            className="px-3 py-1 text-sm bg-blue-100 text-blue-700 rounded hover:bg-blue-200"
          >
            18 aleatórios
          </button>
          <button
            onClick={clearSelection}
            className="px-3 py-1 text-sm bg-red-100 text-red-700 rounded hover:bg-red-200"
          >
            Limpar
          </button>
        </div>
      </div>

      <div className="grid grid-cols-5 gap-3">
        {numbers.map((num) => {
          const isSelected = selectedNumbers.includes(num)
          const isDisabled = !isSelected && selectedNumbers.length >= maxSelection

          return (
            <button
              key={num}
              onClick={() => toggleNumber(num)}
              disabled={isDisabled}
              className={`
                aspect-square rounded-lg font-bold text-lg transition-all transform
                ${isSelected
                  ? 'bg-gradient-to-br from-blue-600 to-blue-800 text-white scale-105 shadow-lg'
                  : isDisabled
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-white border-2 border-gray-300 text-gray-700 hover:border-blue-500 hover:scale-105'
                }
              `}
            >
              {num.toString().padStart(2, '0')}
            </button>
          )
        })}
      </div>
    </div>
  )
}
