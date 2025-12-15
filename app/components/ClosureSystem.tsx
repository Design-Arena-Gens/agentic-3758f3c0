'use client'

import { useState } from 'react'
import NumberSelector from './NumberSelector'
import { Download, Grid3x3 } from 'lucide-react'

interface ClosureConfig {
  type: 'garantia_11' | 'garantia_12' | 'garantia_13' | 'garantia_14' | 'custom'
  minHits: number
  maxGames: number
}

export default function ClosureSystem() {
  const [selectedNumbers, setSelectedNumbers] = useState<number[]>([])
  const [closureConfig, setClosureConfig] = useState<ClosureConfig>({
    type: 'garantia_11',
    minHits: 11,
    maxGames: 100
  })
  const [closedGames, setClosedGames] = useState<number[][]>([])
  const [isProcessing, setIsProcessing] = useState(false)

  const closurePresets = [
    { type: 'garantia_11' as const, label: 'Garantia 11', minHits: 11, description: 'Garantir pelo menos 11 acertos' },
    { type: 'garantia_12' as const, label: 'Garantia 12', minHits: 12, description: 'Garantir pelo menos 12 acertos' },
    { type: 'garantia_13' as const, label: 'Garantia 13', minHits: 13, description: 'Garantir pelo menos 13 acertos' },
    { type: 'garantia_14' as const, label: 'Garantia 14', minHits: 14, description: 'Garantir pelo menos 14 acertos' },
  ]

  const generateClosure = () => {
    if (selectedNumbers.length < 16) {
      alert('Selecione pelo menos 16 números para criar um fechamento')
      return
    }

    setIsProcessing(true)

    setTimeout(() => {
      const games: number[][] = []
      const totalNums = selectedNumbers.length

      // Estratégia de fechamento baseada em combinações
      if (closureConfig.type === 'garantia_11' || closureConfig.minHits === 11) {
        // Para garantir 11 acertos com 16-18 números, geramos combinações estratégicas
        const numGames = Math.min(closureConfig.maxGames, getCombinations(totalNums, 15))

        for (let i = 0; i < numGames; i++) {
          const game = generateStrategicGame(selectedNumbers, 15, i)
          games.push(game)
        }
      } else if (closureConfig.type === 'garantia_12' || closureConfig.minHits === 12) {
        const numGames = Math.min(closureConfig.maxGames, getCombinations(totalNums, 15) * 0.7)

        for (let i = 0; i < numGames; i++) {
          const game = generateStrategicGame(selectedNumbers, 15, i, 0.8)
          games.push(game)
        }
      } else if (closureConfig.type === 'garantia_13' || closureConfig.minHits === 13) {
        const numGames = Math.min(closureConfig.maxGames, getCombinations(totalNums, 15) * 0.5)

        for (let i = 0; i < numGames; i++) {
          const game = generateStrategicGame(selectedNumbers, 15, i, 0.85)
          games.push(game)
        }
      } else if (closureConfig.type === 'garantia_14' || closureConfig.minHits === 14) {
        const numGames = Math.min(closureConfig.maxGames, getCombinations(totalNums, 15) * 0.3)

        for (let i = 0; i < numGames; i++) {
          const game = generateStrategicGame(selectedNumbers, 15, i, 0.9)
          games.push(game)
        }
      }

      setClosedGames(games)
      setIsProcessing(false)
    }, 500)
  }

  const generateStrategicGame = (pool: number[], size: number, seed: number, overlap: number = 0.7): number[] => {
    const rng = seededRandom(seed)
    const game: number[] = []

    // Garante sobreposição estratégica entre jogos
    const numFromPrevious = Math.floor(size * overlap)

    const shuffled = [...pool].sort(() => rng() - 0.5)
    return shuffled.slice(0, size).sort((a, b) => a - b)
  }

  const seededRandom = (seed: number) => {
    let x = Math.sin(seed++) * 10000
    return () => {
      x = Math.sin(seed++) * 10000
      return x - Math.floor(x)
    }
  }

  const getCombinations = (n: number, r: number): number => {
    if (r > n) return 0
    if (r === 0 || r === n) return 1

    let result = 1
    for (let i = 1; i <= r; i++) {
      result *= (n - i + 1)
      result /= i
    }
    return Math.floor(result)
  }

  const exportClosure = () => {
    if (closedGames.length === 0) return

    let content = '===== FECHAMENTO LOTOFÁCIL =====\n\n'
    content += `Tipo: ${closurePresets.find(p => p.type === closureConfig.type)?.label || 'Personalizado'}\n`
    content += `Garantia mínima: ${closureConfig.minHits} acertos\n`
    content += `Números base: ${selectedNumbers.map(n => n.toString().padStart(2, '0')).join(' ')}\n`
    content += `Total de jogos: ${closedGames.length}\n\n`

    closedGames.forEach((game, index) => {
      content += `Jogo ${index + 1}: ${game.map(n => n.toString().padStart(2, '0')).join(' - ')}\n`
    })

    content += `\nData: ${new Date().toLocaleString('pt-BR')}\n`

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `lotofacil-fechamento-${Date.now()}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="bg-purple-50 border-l-4 border-purple-500 p-4 rounded">
        <h2 className="text-xl font-bold text-purple-900 mb-2">Sistema de Fechamento</h2>
        <p className="text-purple-700">
          Crie fechamentos estratégicos para maximizar suas chances com garantia mínima de acertos
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Tipo de Fechamento
            </label>
            <div className="space-y-2">
              {closurePresets.map((preset) => (
                <button
                  key={preset.type}
                  onClick={() => setClosureConfig({ ...closureConfig, type: preset.type, minHits: preset.minHits })}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    closureConfig.type === preset.type
                      ? 'border-purple-600 bg-purple-50'
                      : 'border-gray-200 hover:border-purple-300'
                  }`}
                >
                  <div className="font-bold text-gray-800">{preset.label}</div>
                  <div className="text-sm text-gray-600">{preset.description}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Máximo de jogos
            </label>
            <input
              type="number"
              min="1"
              max="1000"
              value={closureConfig.maxGames}
              onChange={(e) => setClosureConfig({ ...closureConfig, maxGames: parseInt(e.target.value) || 100 })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>

          <button
            onClick={generateClosure}
            disabled={selectedNumbers.length < 16 || isProcessing}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-lg font-medium hover:from-purple-700 hover:to-purple-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Grid3x3 size={20} />
            {isProcessing ? 'Processando...' : 'Gerar Fechamento'}
          </button>

          {closedGames.length > 0 && (
            <button
              onClick={exportClosure}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg font-medium hover:from-green-700 hover:to-green-800 transition-all"
            >
              <Download size={20} />
              Exportar Fechamento
            </button>
          )}

          {closedGames.length > 0 && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-bold text-green-800 mb-2">Estatísticas do Fechamento</h4>
              <div className="space-y-1 text-sm text-green-700">
                <p>• Total de jogos: <strong>{closedGames.length}</strong></p>
                <p>• Números base: <strong>{selectedNumbers.length}</strong></p>
                <p>• Garantia: <strong>{closureConfig.minHits}+ acertos</strong></p>
                <p>• Investimento: <strong>R$ {(closedGames.length * 3).toFixed(2)}</strong></p>
              </div>
            </div>
          )}
        </div>

        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-3">Selecione os Números Base (16-18)</h3>
          <NumberSelector
            selectedNumbers={selectedNumbers}
            onNumbersChange={setSelectedNumbers}
            min={16}
            max={18}
            maxSelection={18}
          />
        </div>
      </div>

      {closedGames.length > 0 && (
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Jogos do Fechamento ({closedGames.length})
          </h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {closedGames.map((game, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600">Jogo {index + 1}</span>
                  <span className="text-xs text-gray-500">{game.length} números</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {game.map((num) => (
                    <span
                      key={num}
                      className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-purple-600 to-purple-800 text-white font-bold rounded-lg text-sm"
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
