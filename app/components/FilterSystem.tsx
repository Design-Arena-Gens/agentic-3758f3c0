'use client'

import { useState } from 'react'
import { Filter, Download } from 'lucide-react'

interface FilterConfig {
  minEvens: number
  maxEvens: number
  minOdds: number
  maxOdds: number
  minPrimes: number
  maxPrimes: number
  minSequential: number
  maxSequential: number
  minSum: number
  maxSum: number
  avoidRepeated: boolean
  lastDrawNumbers: number[]
}

export default function FilterSystem() {
  const [numGames, setNumGames] = useState<number>(50)
  const [gameSize, setGameSize] = useState<number>(15)
  const [filterConfig, setFilterConfig] = useState<FilterConfig>({
    minEvens: 5,
    maxEvens: 10,
    minOdds: 5,
    maxOdds: 10,
    minPrimes: 3,
    maxPrimes: 8,
    minSequential: 0,
    maxSequential: 3,
    minSum: 120,
    maxSum: 200,
    avoidRepeated: false,
    lastDrawNumbers: []
  })
  const [filteredGames, setFilteredGames] = useState<number[][]>([])
  const [isProcessing, setIsProcessing] = useState(false)
  const [stats, setStats] = useState({ generated: 0, filtered: 0, accepted: 0 })

  const generateWithFilters = () => {
    setIsProcessing(true)
    setStats({ generated: 0, filtered: 0, accepted: 0 })

    setTimeout(() => {
      const games: number[][] = []
      let generated = 0
      let filtered = 0
      let accepted = 0

      const maxAttempts = numGames * 100

      while (games.length < numGames && generated < maxAttempts) {
        const game = generateRandomGame(gameSize)
        generated++

        if (passesFilters(game, filterConfig)) {
          games.push(game)
          accepted++
        } else {
          filtered++
        }
      }

      setFilteredGames(games)
      setStats({ generated, filtered, accepted })
      setIsProcessing(false)
    }, 500)
  }

  const generateRandomGame = (size: number): number[] => {
    const numbers = Array.from({ length: 25 }, (_, i) => i + 1)
    const shuffled = numbers.sort(() => Math.random() - 0.5)
    return shuffled.slice(0, size).sort((a, b) => a - b)
  }

  const passesFilters = (game: number[], config: FilterConfig): boolean => {
    // Verifica pares e ímpares
    const evens = game.filter(n => n % 2 === 0).length
    const odds = game.filter(n => n % 2 === 1).length

    if (evens < config.minEvens || evens > config.maxEvens) return false
    if (odds < config.minOdds || odds > config.maxOdds) return false

    // Verifica números primos
    const primes = game.filter(n => isPrime(n)).length
    if (primes < config.minPrimes || primes > config.maxPrimes) return false

    // Verifica números sequenciais
    const sequential = countSequential(game)
    if (sequential < config.minSequential || sequential > config.maxSequential) return false

    // Verifica soma total
    const sum = game.reduce((a, b) => a + b, 0)
    if (sum < config.minSum || sum > config.maxSum) return false

    // Verifica repetição do último sorteio
    if (config.avoidRepeated && config.lastDrawNumbers.length > 0) {
      const repeated = game.filter(n => config.lastDrawNumbers.includes(n)).length
      if (repeated > 8) return false // Evita mais de 8 números repetidos
    }

    return true
  }

  const isPrime = (num: number): boolean => {
    if (num < 2) return false
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) return false
    }
    return true
  }

  const countSequential = (game: number[]): number => {
    let count = 0
    for (let i = 1; i < game.length; i++) {
      if (game[i] === game[i - 1] + 1) {
        count++
      }
    }
    return count
  }

  const exportFiltered = () => {
    if (filteredGames.length === 0) return

    let content = '===== JOGOS FILTRADOS - LOTOFÁCIL =====\n\n'
    content += `Filtros aplicados:\n`
    content += `• Pares: ${filterConfig.minEvens} a ${filterConfig.maxEvens}\n`
    content += `• Ímpares: ${filterConfig.minOdds} a ${filterConfig.maxOdds}\n`
    content += `• Primos: ${filterConfig.minPrimes} a ${filterConfig.maxPrimes}\n`
    content += `• Sequenciais: ${filterConfig.minSequential} a ${filterConfig.maxSequential}\n`
    content += `• Soma: ${filterConfig.minSum} a ${filterConfig.maxSum}\n`
    content += `\nEstatísticas:\n`
    content += `• Jogos gerados: ${stats.generated}\n`
    content += `• Jogos filtrados: ${stats.filtered}\n`
    content += `• Jogos aceitos: ${stats.accepted}\n`
    content += `• Taxa de aprovação: ${((stats.accepted / stats.generated) * 100).toFixed(2)}%\n\n`

    filteredGames.forEach((game, index) => {
      const evens = game.filter(n => n % 2 === 0).length
      const primes = game.filter(n => isPrime(n)).length
      const sum = game.reduce((a, b) => a + b, 0)

      content += `Jogo ${index + 1}: ${game.map(n => n.toString().padStart(2, '0')).join(' - ')}\n`
      content += `  Pares: ${evens} | Ímpares: ${game.length - evens} | Primos: ${primes} | Soma: ${sum}\n\n`
    })

    content += `Data: ${new Date().toLocaleString('pt-BR')}\n`

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `lotofacil-filtrados-${Date.now()}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-6">
      <div className="bg-teal-50 border-l-4 border-teal-500 p-4 rounded">
        <h2 className="text-xl font-bold text-teal-900 mb-2">Sistema de Filtros Avançados</h2>
        <p className="text-teal-700">
          Aplique filtros inteligentes para gerar jogos com características específicas
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-bold text-gray-800 mb-3">Configurações Gerais</h3>

            <div className="space-y-3">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Quantidade de jogos
                </label>
                <input
                  type="number"
                  min="1"
                  max="500"
                  value={numGames}
                  onChange={(e) => setNumGames(parseInt(e.target.value) || 50)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Números por jogo
                </label>
                <select
                  value={gameSize}
                  onChange={(e) => setGameSize(parseInt(e.target.value))}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent"
                >
                  <option value={15}>15 números</option>
                  <option value={16}>16 números</option>
                  <option value={17}>17 números</option>
                  <option value={18}>18 números</option>
                </select>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-bold text-gray-800 mb-3">Filtro de Pares e Ímpares</h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Mín. Pares
                </label>
                <input
                  type="number"
                  min="0"
                  max={gameSize}
                  value={filterConfig.minEvens}
                  onChange={(e) => setFilterConfig({ ...filterConfig, minEvens: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Máx. Pares
                </label>
                <input
                  type="number"
                  min="0"
                  max={gameSize}
                  value={filterConfig.maxEvens}
                  onChange={(e) => setFilterConfig({ ...filterConfig, maxEvens: parseInt(e.target.value) || gameSize })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Mín. Ímpares
                </label>
                <input
                  type="number"
                  min="0"
                  max={gameSize}
                  value={filterConfig.minOdds}
                  onChange={(e) => setFilterConfig({ ...filterConfig, minOdds: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Máx. Ímpares
                </label>
                <input
                  type="number"
                  min="0"
                  max={gameSize}
                  value={filterConfig.maxOdds}
                  onChange={(e) => setFilterConfig({ ...filterConfig, maxOdds: parseInt(e.target.value) || gameSize })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-bold text-gray-800 mb-3">Filtro de Números Primos</h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Mínimo Primos
                </label>
                <input
                  type="number"
                  min="0"
                  max={gameSize}
                  value={filterConfig.minPrimes}
                  onChange={(e) => setFilterConfig({ ...filterConfig, minPrimes: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Máximo Primos
                </label>
                <input
                  type="number"
                  min="0"
                  max={gameSize}
                  value={filterConfig.maxPrimes}
                  onChange={(e) => setFilterConfig({ ...filterConfig, maxPrimes: parseInt(e.target.value) || gameSize })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Primos de 1-25: 2, 3, 5, 7, 11, 13, 17, 19, 23
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-bold text-gray-800 mb-3">Filtro de Sequências</h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Mín. Sequenciais
                </label>
                <input
                  type="number"
                  min="0"
                  max="5"
                  value={filterConfig.minSequential}
                  onChange={(e) => setFilterConfig({ ...filterConfig, minSequential: parseInt(e.target.value) || 0 })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Máx. Sequenciais
                </label>
                <input
                  type="number"
                  min="0"
                  max="5"
                  value={filterConfig.maxSequential}
                  onChange={(e) => setFilterConfig({ ...filterConfig, maxSequential: parseInt(e.target.value) || 5 })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Ex: 12-13-14 = 2 sequências
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-bold text-gray-800 mb-3">Filtro de Soma</h3>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Soma Mínima
                </label>
                <input
                  type="number"
                  min="120"
                  max="350"
                  value={filterConfig.minSum}
                  onChange={(e) => setFilterConfig({ ...filterConfig, minSum: parseInt(e.target.value) || 120 })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-600 mb-1">
                  Soma Máxima
                </label>
                <input
                  type="number"
                  min="120"
                  max="350"
                  value={filterConfig.maxSum}
                  onChange={(e) => setFilterConfig({ ...filterConfig, maxSum: parseInt(e.target.value) || 350 })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm"
                />
              </div>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Soma ideal: 150-210
            </p>
          </div>

          <div className="bg-white border border-gray-200 rounded-lg p-4">
            <h3 className="font-bold text-gray-800 mb-3">Opções Adicionais</h3>

            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={filterConfig.avoidRepeated}
                onChange={(e) => setFilterConfig({ ...filterConfig, avoidRepeated: e.target.checked })}
                className="w-4 h-4 text-teal-600"
              />
              <span className="text-sm text-gray-700">
                Evitar muitos números do último sorteio
              </span>
            </label>
          </div>

          <button
            onClick={generateWithFilters}
            disabled={isProcessing}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-teal-600 to-teal-700 text-white rounded-lg font-medium hover:from-teal-700 hover:to-teal-800 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Filter size={20} />
            {isProcessing ? 'Gerando...' : 'Gerar com Filtros'}
          </button>

          {filteredGames.length > 0 && (
            <>
              <button
                onClick={exportFiltered}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg font-medium hover:from-green-700 hover:to-green-800 transition-all"
              >
                <Download size={20} />
                Exportar Jogos Filtrados
              </button>

              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                <h4 className="font-bold text-blue-800 mb-2">Estatísticas</h4>
                <div className="space-y-1 text-sm text-blue-700">
                  <p>• Gerados: <strong>{stats.generated}</strong></p>
                  <p>• Filtrados: <strong>{stats.filtered}</strong></p>
                  <p>• Aceitos: <strong>{stats.accepted}</strong></p>
                  <p>• Taxa: <strong>{((stats.accepted / stats.generated) * 100).toFixed(2)}%</strong></p>
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {filteredGames.length > 0 && (
        <div className="bg-gray-50 rounded-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            Jogos Aprovados nos Filtros ({filteredGames.length})
          </h3>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {filteredGames.map((game, index) => {
              const evens = game.filter(n => n % 2 === 0).length
              const primes = game.filter(n => isPrime(n)).length
              const sum = game.reduce((a, b) => a + b, 0)

              return (
                <div key={index} className="bg-white p-4 rounded-lg shadow-sm border border-gray-200">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-600">Jogo {index + 1}</span>
                    <span className="text-xs text-gray-500">
                      P:{evens} I:{game.length - evens} Pr:{primes} Σ:{sum}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {game.map((num) => (
                      <span
                        key={num}
                        className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-teal-600 to-teal-800 text-white font-bold rounded-lg text-sm"
                      >
                        {num.toString().padStart(2, '0')}
                      </span>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
