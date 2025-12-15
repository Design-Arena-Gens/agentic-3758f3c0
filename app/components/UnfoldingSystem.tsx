'use client'

import { useState } from 'react'
import NumberSelector from './NumberSelector'
import { Download, TrendingUp } from 'lucide-react'

interface UnfoldingConfig {
  method: 'systematic' | 'reduced' | 'conditional' | 'alternated'
  gameSize: number
}

export default function UnfoldingSystem() {
  const [selectedNumbers, setSelectedNumbers] = useState<number[]>([])
  const [unfoldingConfig, setUnfoldingConfig] = useState<UnfoldingConfig>({
    method: 'systematic',
    gameSize: 15
  })
  const [unfoldedGames, setUnfoldedGames] = useState<number[][]>([])
  const [isProcessing, setIsProcessing] = useState(false)

  const unfoldingMethods = [
    {
      method: 'systematic' as const,
      label: 'Desdobramento Sistemático',
      description: 'Todas as combinações possíveis dos números selecionados'
    },
    {
      method: 'reduced' as const,
      label: 'Desdobramento Reduzido',
      description: 'Combinações otimizadas com cobertura inteligente'
    },
    {
      method: 'conditional' as const,
      label: 'Desdobramento Condicional',
      description: 'Combinações com condições de pares/ímpares e primos'
    },
    {
      method: 'alternated' as const,
      label: 'Desdobramento Alternado',
      description: 'Alterna números entre linhas, colunas e grupos'
    }
  ]

  const generateUnfolding = () => {
    if (selectedNumbers.length < 16) {
      alert('Selecione pelo menos 16 números para desdobramento')
      return
    }

    setIsProcessing(true)

    setTimeout(() => {
      const games: number[][] = []

      switch (unfoldingConfig.method) {
        case 'systematic':
          generateSystematic(games)
          break
        case 'reduced':
          generateReduced(games)
          break
        case 'conditional':
          generateConditional(games)
          break
        case 'alternated':
          generateAlternated(games)
          break
      }

      setUnfoldedGames(games)
      setIsProcessing(false)
    }, 500)
  }

  const generateSystematic = (games: number[][]) => {
    // Gera combinações sistemáticas com limite
    const maxGames = 100
    const totalCombinations = calculateCombinations(selectedNumbers.length, unfoldingConfig.gameSize)

    if (totalCombinations <= maxGames) {
      generateAllCombinations(selectedNumbers, unfoldingConfig.gameSize, games, maxGames)
    } else {
      // Se muitas combinações, gera amostra representativa
      for (let i = 0; i < maxGames; i++) {
        const game = generateStrategicCombination(selectedNumbers, unfoldingConfig.gameSize, i)
        games.push(game)
      }
    }
  }

  const generateReduced = (games: number[][]) => {
    const numGames = Math.min(50, calculateCombinations(selectedNumbers.length, unfoldingConfig.gameSize))

    for (let i = 0; i < numGames; i++) {
      const game = generateReducedCombination(selectedNumbers, unfoldingConfig.gameSize, i)
      if (!games.some(g => arraysEqual(g, game))) {
        games.push(game)
      }
    }
  }

  const generateConditional = (games: number[][]) => {
    const evens = selectedNumbers.filter(n => n % 2 === 0)
    const odds = selectedNumbers.filter(n => n % 2 === 1)
    const primes = selectedNumbers.filter(n => isPrime(n))

    const numGames = 40

    for (let i = 0; i < numGames; i++) {
      const game: number[] = []

      // Balanceia pares e ímpares
      const numEvens = Math.floor(unfoldingConfig.gameSize * 0.5) + (i % 3) - 1
      const numOdds = unfoldingConfig.gameSize - numEvens

      const selectedEvens = shuffleArray([...evens], i).slice(0, Math.min(numEvens, evens.length))
      const selectedOdds = shuffleArray([...odds], i + 1000).slice(0, Math.min(numOdds, odds.length))

      game.push(...selectedEvens, ...selectedOdds)

      while (game.length < unfoldingConfig.gameSize) {
        const remaining = selectedNumbers.filter(n => !game.includes(n))
        if (remaining.length > 0) {
          game.push(remaining[i % remaining.length])
        } else break
      }

      games.push(game.slice(0, unfoldingConfig.gameSize).sort((a, b) => a - b))
    }
  }

  const generateAlternated = (games: number[][]) => {
    const numGames = 50

    // Divide números em grupos (linhas da cartela)
    const line1 = selectedNumbers.filter(n => n >= 1 && n <= 5)
    const line2 = selectedNumbers.filter(n => n >= 6 && n <= 10)
    const line3 = selectedNumbers.filter(n => n >= 11 && n <= 15)
    const line4 = selectedNumbers.filter(n => n >= 16 && n <= 20)
    const line5 = selectedNumbers.filter(n => n >= 21 && n <= 25)

    for (let i = 0; i < numGames; i++) {
      const game: number[] = []

      // Pega números alternados de cada linha
      const numsPerLine = Math.floor(unfoldingConfig.gameSize / 5)
      const extra = unfoldingConfig.gameSize % 5

      ;[line1, line2, line3, line4, line5].forEach((line, idx) => {
        const take = numsPerLine + (idx < extra ? 1 : 0)
        const shuffled = shuffleArray([...line], i + idx * 100)
        game.push(...shuffled.slice(0, Math.min(take, line.length)))
      })

      while (game.length < unfoldingConfig.gameSize) {
        const remaining = selectedNumbers.filter(n => !game.includes(n))
        if (remaining.length > 0) {
          game.push(remaining[i % remaining.length])
        } else break
      }

      games.push(game.slice(0, unfoldingConfig.gameSize).sort((a, b) => a - b))
    }
  }

  const generateAllCombinations = (arr: number[], size: number, results: number[][], limit: number) => {
    const combine = (start: number, combo: number[]) => {
      if (combo.length === size) {
        if (results.length < limit) {
          results.push([...combo].sort((a, b) => a - b))
        }
        return
      }

      for (let i = start; i < arr.length && results.length < limit; i++) {
        combo.push(arr[i])
        combine(i + 1, combo)
        combo.pop()
      }
    }

    combine(0, [])
  }

  const generateStrategicCombination = (pool: number[], size: number, seed: number): number[] => {
    const shuffled = shuffleArray([...pool], seed)
    return shuffled.slice(0, size).sort((a, b) => a - b)
  }

  const generateReducedCombination = (pool: number[], size: number, seed: number): number[] => {
    const rng = seededRandom(seed)
    const game: number[] = []

    // Estratégia de redução: prioriza distribuição uniforme
    const step = pool.length / size
    for (let i = 0; i < size && i * step < pool.length; i++) {
      const idx = Math.floor((i * step + rng() * step) % pool.length)
      if (!game.includes(pool[idx])) {
        game.push(pool[idx])
      }
    }

    while (game.length < size) {
      const remaining = pool.filter(n => !game.includes(n))
      if (remaining.length > 0) {
        const idx = Math.floor(rng() * remaining.length)
        game.push(remaining[idx])
      } else break
    }

    return game.sort((a, b) => a - b)
  }

  const shuffleArray = (array: number[], seed: number): number[] => {
    const rng = seededRandom(seed)
    const shuffled = [...array]
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1))
      ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
    }
    return shuffled
  }

  const seededRandom = (seed: number) => {
    let x = Math.sin(seed++) * 10000
    return () => {
      x = Math.sin(seed++) * 10000
      return x - Math.floor(x)
    }
  }

  const calculateCombinations = (n: number, r: number): number => {
    if (r > n) return 0
    let result = 1
    for (let i = 1; i <= r; i++) {
      result *= (n - i + 1)
      result /= i
    }
    return Math.floor(result)
  }

  const isPrime = (num: number): boolean => {
    if (num < 2) return false
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) return false
    }
    return true
  }

  const arraysEqual = (a: number[], b: number[]): boolean => {
    return a.length === b.length && a.every((val, idx) => val === b[idx])
  }

  const exportUnfolding = () => {
    if (unfoldedGames.length === 0) return

    const methodLabel = unfoldingMethods.find(m => m.method === unfoldingConfig.method)?.label || 'Desdobramento'

    let content = '===== DESDOBRAMENTO LOTOFÁCIL =====\n\n'
    content += `Método: ${methodLabel}\n`
    content += `Números base: ${selectedNumbers.map(n => n.toString().padStart(2, '0')).join(' ')}\n`
    content += `Números por jogo: ${unfoldingConfig.gameSize}\n`
    content += `Total de jogos: ${unfoldedGames.length}\n\n`

    unfoldedGames.forEach((game, index) => {
      content += `Jogo ${index + 1}: ${game.map(n => n.toString().padStart(2, '0')).join(' - ')}\n`
    })

    content += `\nInvestimento total: R$ ${(unfoldedGames.length * 3).toFixed(2)}\n`
    content += `Data: ${new Date().toLocaleString('pt-BR')}\n`

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `lotofacil-desdobramento-${Date.now()}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="bg-orange-50 border-l-4 border-orange-500 p-4 rounded">
        <h2 className="text-xl font-bold text-orange-900 mb-2">Sistema de Desdobramento</h2>
        <p className="text-orange-700">
          Desdobre seus números em múltiplos jogos com estratégias avançadas de combinação
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Método de Desdobramento
            </label>
            <div className="space-y-2">
              {unfoldingMethods.map((method) => (
                <button
                  key={method.method}
                  onClick={() => setUnfoldingConfig({ ...unfoldingConfig, method: method.method })}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
                    unfoldingConfig.method === method.method
                      ? 'border-orange-600 bg-orange-50'
                      : 'border-gray-200 hover:border-orange-300'
                  }`}
                >
                  <div className="font-bold text-gray-800">{method.label}</div>
                  <div className="text-sm text-gray-600">{method.description}</div>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Números por jogo
            </label>
            <select
              value={unfoldingConfig.gameSize}
              onChange={(e) => setUnfoldingConfig({ ...unfoldingConfig, gameSize: parseInt(e.target.value) })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
            >
              <option value={15}>15 números</option>
              <option value={16}>16 números</option>
              <option value={17}>17 números</option>
              <option value={18}>18 números</option>
            </select>
          </div>

          <button
            onClick={generateUnfolding}
            disabled={selectedNumbers.length < 16 || isProcessing}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-orange-600 to-orange-700 text-white rounded-lg font-medium hover:from-orange-700 hover:to-orange-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <TrendingUp size={20} />
            {isProcessing ? 'Processando...' : 'Gerar Desdobramento'}
          </button>

          {unfoldedGames.length > 0 && (
            <button
              onClick={exportUnfolding}
              className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg font-medium hover:from-green-700 hover:to-green-800 transition-all"
            >
              <Download size={20} />
              Exportar Desdobramento
            </button>
          )}

          {unfoldedGames.length > 0 && (
            <div className="bg-green-50 border border-green-200 rounded-lg p-4">
              <h4 className="font-bold text-green-800 mb-2">Estatísticas</h4>
              <div className="space-y-1 text-sm text-green-700">
                <p>• Total de jogos: <strong>{unfoldedGames.length}</strong></p>
                <p>• Números base: <strong>{selectedNumbers.length}</strong></p>
                <p>• Por jogo: <strong>{unfoldingConfig.gameSize} números</strong></p>
                <p>• Investimento: <strong>R$ {(unfoldedGames.length * 3).toFixed(2)}</strong></p>
              </div>
            </div>
          )}
        </div>

        <div>
          <h3 className="text-lg font-bold text-gray-800 mb-3">Selecione os Números Base (16-25)</h3>
          <NumberSelector
            selectedNumbers={selectedNumbers}
            onNumbersChange={setSelectedNumbers}
            min={16}
            max={25}
            maxSelection={25}
          />
        </div>
      </div>

      {unfoldedGames.length > 0 && (
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Jogos Desdobrados ({unfoldedGames.length})
          </h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {unfoldedGames.map((game, index) => (
              <div key={index} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-600">Jogo {index + 1}</span>
                  <span className="text-xs text-gray-500">{game.length} números</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {game.map((num) => (
                    <span
                      key={num}
                      className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-orange-600 to-orange-800 text-white font-bold rounded-lg text-sm"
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
