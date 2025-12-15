'use client'

import { useState } from 'react'
import NumberSelector from './NumberSelector'
import { Download, Shuffle } from 'lucide-react'

export default function GameGenerator() {
  const [selectedNumbers, setSelectedNumbers] = useState<number[]>([])
  const [generatedGames, setGeneratedGames] = useState<number[][]>([])
  const [numGames, setNumGames] = useState<number>(5)
  const [gameSize, setGameSize] = useState<number>(15)

  const generateRandomGames = () => {
    const games: number[][] = []
    const allNumbers = Array.from({ length: 25 }, (_, i) => i + 1)

    for (let i = 0; i < numGames; i++) {
      const shuffled = [...allNumbers].sort(() => Math.random() - 0.5)
      games.push(shuffled.slice(0, gameSize).sort((a, b) => a - b))
    }

    setGeneratedGames(games)
  }

  const generateFromSelected = () => {
    if (selectedNumbers.length < 15) {
      alert('Selecione pelo menos 15 números')
      return
    }

    const games: number[][] = []

    for (let i = 0; i < numGames; i++) {
      const shuffled = [...selectedNumbers].sort(() => Math.random() - 0.5)
      games.push(shuffled.slice(0, Math.min(gameSize, selectedNumbers.length)).sort((a, b) => a - b))
    }

    setGeneratedGames(games)
  }

  const exportToTxt = () => {
    if (generatedGames.length === 0) return

    let content = '===== JOGOS GERADOS - LOTOFÁCIL =====\n\n'
    generatedGames.forEach((game, index) => {
      content += `Jogo ${index + 1}: ${game.map(n => n.toString().padStart(2, '0')).join(' - ')}\n`
    })
    content += `\nTotal de jogos: ${generatedGames.length}\n`
    content += `Data: ${new Date().toLocaleString('pt-BR')}\n`

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `lotofacil-jogos-${Date.now()}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
        <h2 className="text-xl font-bold text-blue-900 mb-2">Gerador de Jogos</h2>
        <p className="text-blue-700">
          Gere jogos aleatórios ou use números específicos para criar suas apostas
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quantidade de jogos
            </label>
            <input
              type="number"
              min="1"
              max="100"
              value={numGames}
              onChange={(e) => setNumGames(parseInt(e.target.value) || 1)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Números por jogo
            </label>
            <select
              value={gameSize}
              onChange={(e) => setGameSize(parseInt(e.target.value))}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value={15}>15 números</option>
              <option value={16}>16 números</option>
              <option value={17}>17 números</option>
              <option value={18}>18 números</option>
            </select>
          </div>

          <div className="flex gap-3">
            <button
              onClick={generateRandomGames}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg font-medium hover:from-green-700 hover:to-green-800 transition-all"
            >
              <Shuffle size={20} />
              Gerar Aleatórios
            </button>

            <button
              onClick={generateFromSelected}
              disabled={selectedNumbers.length < 15}
              className="flex-1 flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Shuffle size={20} />
              Usar Selecionados
            </button>
          </div>

          {generatedGames.length > 0 && (
            <button
              onClick={exportToTxt}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg font-medium hover:from-purple-700 hover:to-purple-800 transition-all"
            >
              <Download size={20} />
              Exportar Jogos (.txt)
            </button>
          )}
        </div>

        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-3">Selecionar Números Específicos (Opcional)</h3>
          <NumberSelector
            selectedNumbers={selectedNumbers}
            onNumbersChange={setSelectedNumbers}
            min={15}
            max={18}
            maxSelection={25}
          />
        </div>
      </div>

      {generatedGames.length > 0 && (
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Jogos Gerados ({generatedGames.length})
          </h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {generatedGames.map((game, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600">Jogo {index + 1}</span>
                  <span className="text-xs text-gray-500">{game.length} números</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {game.map((num) => (
                    <span
                      key={num}
                      className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-blue-600 to-blue-800 text-white font-bold rounded-lg text-sm"
                    >
                      {num.toString().padStart(2, '0')}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
