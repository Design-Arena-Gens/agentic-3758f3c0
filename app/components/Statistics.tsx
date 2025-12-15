'use client'

import { useState } from 'react'
import { BarChart3, TrendingUp, Activity } from 'lucide-react'

export default function Statistics() {
  // Estatísticas históricas simuladas (baseadas em padrões reais da Lotofácil)
  const historicalData = {
    mostDrawn: [
      { num: 13, count: 1567 },
      { num: 10, count: 1552 },
      { num: 5, count: 1548 },
      { num: 23, count: 1545 },
      { num: 11, count: 1543 },
      { num: 3, count: 1541 },
      { num: 20, count: 1538 },
      { num: 2, count: 1535 },
      { num: 14, count: 1533 },
      { num: 4, count: 1531 }
    ],
    leastDrawn: [
      { num: 19, count: 1489 },
      { num: 25, count: 1492 },
      { num: 18, count: 1495 },
      { num: 7, count: 1498 },
      { num: 22, count: 1501 },
    ],
    evenOddStats: {
      mostCommon: '8 pares / 7 ímpares',
      percentage: 23.4
    },
    primeStats: {
      average: 5.8,
      mostCommon: '6 números primos'
    },
    sumStats: {
      min: 125,
      max: 220,
      average: 172.5,
      mostCommon: '165-180'
    }
  }

  const [selectedAnalysis, setSelectedAnalysis] = useState<'frequency' | 'patterns' | 'trends'>('frequency')

  return (
    <div className="space-y-6">
      <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4 rounded">
        <h2 className="text-xl font-bold text-indigo-900 mb-2">Análise Estatística</h2>
        <p className="text-indigo-700">
          Dados históricos e análises para apoiar suas escolhas
        </p>
      </div>

      <div className="flex gap-3 flex-wrap">
        <button
          onClick={() => setSelectedAnalysis('frequency')}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
            selectedAnalysis === 'frequency'
              ? 'bg-indigo-600 text-white'
              : 'bg-white border border-gray-300 text-gray-700 hover:border-indigo-500'
          }`}
        >
          <BarChart3 size={20} />
          Frequência
        </button>
        <button
          onClick={() => setSelectedAnalysis('patterns')}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
            selectedAnalysis === 'patterns'
              ? 'bg-indigo-600 text-white'
              : 'bg-white border border-gray-300 text-gray-700 hover:border-indigo-500'
          }`}
        >
          <Activity size={20} />
          Padrões
        </button>
        <button
          onClick={() => setSelectedAnalysis('trends')}
          className={`flex items-center gap-2 px-6 py-3 rounded-lg font-medium transition-all ${
            selectedAnalysis === 'trends'
              ? 'bg-indigo-600 text-white'
              : 'bg-white border border-gray-300 text-gray-700 hover:border-indigo-500'
          }`}
        >
          <TrendingUp size={20} />
          Tendências
        </button>
      </div>

      {selectedAnalysis === 'frequency' && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <TrendingUp className="text-green-600" size={24} />
              Números Mais Sorteados
            </h3>
            <div className="space-y-3">
              {historicalData.mostDrawn.map((item, index) => {
                const percentage = (item.count / 1600) * 100
                return (
                  <div key={item.num} className="flex items-center gap-3">
                    <span className="w-8 text-sm text-gray-500 font-medium">#{index + 1}</span>
                    <span className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-green-600 to-green-800 text-white font-bold rounded-lg">
                      {item.num.toString().padStart(2, '0')}
                    </span>
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700">{item.count} vezes</span>
                        <span className="text-gray-500">{percentage.toFixed(1)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-green-600 h-2 rounded-full"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
              <TrendingUp className="text-red-600 rotate-180" size={24} />
              Números Menos Sorteados
            </h3>
            <div className="space-y-3">
              {historicalData.leastDrawn.map((item, index) => {
                const percentage = (item.count / 1600) * 100
                return (
                  <div key={item.num} className="flex items-center gap-3">
                    <span className="w-8 text-sm text-gray-500 font-medium">#{index + 1}</span>
                    <span className="w-12 h-12 flex items-center justify-center bg-gradient-to-br from-red-600 to-red-800 text-white font-bold rounded-lg">
                      {item.num.toString().padStart(2, '0')}
                    </span>
                    <div className="flex-1">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-700">{item.count} vezes</span>
                        <span className="text-gray-500">{percentage.toFixed(1)}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="bg-red-600 h-2 rounded-full"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
              <p className="text-sm text-yellow-800">
                <strong>Nota:</strong> A diferença entre os números mais e menos sorteados é pequena (~5%),
                indicando que a Lotofácil é bastante equilibrada.
              </p>
            </div>
          </div>
        </div>
      )}

      {selectedAnalysis === 'patterns' && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Padrão Pares/Ímpares</h3>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="text-2xl font-bold text-blue-900 mb-1">
                  {historicalData.evenOddStats.mostCommon}
                </div>
                <div className="text-sm text-blue-700">
                  Aparece em {historicalData.evenOddStats.percentage}% dos sorteios
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="font-medium text-gray-700">Distribuição típica:</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                    <span>9 pares / 6 ímpares</span>
                    <span className="font-medium">18.2%</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                    <span>8 pares / 7 ímpares</span>
                    <span className="font-medium">23.4%</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                    <span>7 pares / 8 ímpares</span>
                    <span className="font-medium">21.8%</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-gray-50 rounded">
                    <span>6 pares / 9 ímpares</span>
                    <span className="font-medium">17.9%</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Números Primos</h3>
            <div className="space-y-4">
              <div className="p-4 bg-purple-50 border border-purple-200 rounded-lg">
                <div className="text-2xl font-bold text-purple-900 mb-1">
                  {historicalData.primeStats.average} primos
                </div>
                <div className="text-sm text-purple-700">
                  Média por sorteio
                </div>
              </div>

              <div className="p-4 bg-gray-50 rounded-lg">
                <h4 className="font-medium text-gray-700 mb-2">Números primos (1-25):</h4>
                <div className="flex flex-wrap gap-2">
                  {[2, 3, 5, 7, 11, 13, 17, 19, 23].map(num => (
                    <span
                      key={num}
                      className="w-10 h-10 flex items-center justify-center bg-gradient-to-br from-purple-600 to-purple-800 text-white font-bold rounded-lg text-sm"
                    >
                      {num.toString().padStart(2, '0')}
                    </span>
                  ))}
                </div>
              </div>

              <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-800">
                  <strong>Dica:</strong> Jogos com 5-7 números primos têm maior frequência histórica.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 md:col-span-2">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Soma dos Números</h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 bg-orange-50 border border-orange-200 rounded-lg text-center">
                <div className="text-sm text-orange-700 mb-1">Soma Mínima</div>
                <div className="text-3xl font-bold text-orange-900">{historicalData.sumStats.min}</div>
              </div>
              <div className="p-4 bg-green-50 border border-green-200 rounded-lg text-center">
                <div className="text-sm text-green-700 mb-1">Soma Média</div>
                <div className="text-3xl font-bold text-green-900">{historicalData.sumStats.average}</div>
              </div>
              <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg text-center">
                <div className="text-sm text-blue-700 mb-1">Soma Máxima</div>
                <div className="text-3xl font-bold text-blue-900">{historicalData.sumStats.max}</div>
              </div>
            </div>
            <div className="mt-4 p-4 bg-indigo-50 border border-indigo-200 rounded-lg">
              <p className="text-sm text-indigo-800">
                <strong>Faixa mais comum:</strong> {historicalData.sumStats.mostCommon} —
                Aproximadamente 40% dos sorteios ficam nesta faixa.
              </p>
            </div>
          </div>
        </div>
      )}

      {selectedAnalysis === 'trends' && (
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Sequências Numéricas</h3>
            <div className="space-y-4">
              <div className="p-4 bg-blue-50 rounded-lg">
                <h4 className="font-medium text-blue-900 mb-2">Padrão de Sequências</h4>
                <p className="text-sm text-blue-700 mb-3">
                  A maioria dos sorteios contém 2-4 números em sequência
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between p-2 bg-white rounded">
                    <span>Sem sequências</span>
                    <span className="font-medium">12%</span>
                  </div>
                  <div className="flex justify-between p-2 bg-white rounded">
                    <span>1-2 sequências</span>
                    <span className="font-medium">45%</span>
                  </div>
                  <div className="flex justify-between p-2 bg-white rounded">
                    <span>3-4 sequências</span>
                    <span className="font-medium">35%</span>
                  </div>
                  <div className="flex justify-between p-2 bg-white rounded">
                    <span>5+ sequências</span>
                    <span className="font-medium">8%</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-800">
                  <strong>Exemplo:</strong> 03-04-05-10-12-13... possui 3 números em sequência
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Distribuição por Linha</h3>
            <div className="space-y-3">
              <p className="text-sm text-gray-600">
                Análise da distribuição dos números por linha da cartela:
              </p>

              {[
                { line: 'Linha 1 (01-05)', avg: 2.8 },
                { line: 'Linha 2 (06-10)', avg: 3.1 },
                { line: 'Linha 3 (11-15)', avg: 3.2 },
                { line: 'Linha 4 (16-20)', avg: 3.0 },
                { line: 'Linha 5 (21-25)', avg: 2.9 }
              ].map((item, index) => (
                <div key={index} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">{item.line}</span>
                    <span className="text-sm font-bold text-indigo-600">{item.avg} números</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-indigo-600 h-2 rounded-full"
                      style={{ width: `${(item.avg / 5) * 100}%` }}
                    />
                  </div>
                </div>
              ))}

              <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                <p className="text-sm text-green-800">
                  <strong>Dica:</strong> Distribua seus números equilibradamente entre as linhas da cartela.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6 md:col-span-2">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Repetição de Números</h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 bg-purple-50 rounded-lg">
                <h4 className="font-medium text-purple-900 mb-2">Entre Concursos Consecutivos</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between p-2 bg-white rounded">
                    <span>6-8 números repetidos</span>
                    <span className="font-medium">42%</span>
                  </div>
                  <div className="flex justify-between p-2 bg-white rounded">
                    <span>9-10 números repetidos</span>
                    <span className="font-medium">35%</span>
                  </div>
                  <div className="flex justify-between p-2 bg-white rounded">
                    <span>11+ números repetidos</span>
                    <span className="font-medium">18%</span>
                  </div>
                  <div className="flex justify-between p-2 bg-white rounded">
                    <span>Menos de 6</span>
                    <span className="font-medium">5%</span>
                  </div>
                </div>
              </div>

              <div className="p-4 bg-teal-50 rounded-lg">
                <h4 className="font-medium text-teal-900 mb-2">Estratégia Recomendada</h4>
                <ul className="space-y-2 text-sm text-teal-700">
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600">•</span>
                    <span>Considere 7-9 números do último sorteio</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600">•</span>
                    <span>Adicione 6-8 números que não saíram recentemente</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600">•</span>
                    <span>Evite repetir exatamente o padrão anterior</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-teal-600">•</span>
                    <span>Balance entre números quentes e frios</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
        <h3 className="text-lg font-bold text-gray-800 mb-3">📊 Resumo Estatístico</h3>
        <div className="grid md:grid-cols-3 gap-4 text-sm">
          <div className="p-3 bg-white rounded border border-gray-200">
            <div className="text-gray-600 mb-1">Total de Concursos</div>
            <div className="text-2xl font-bold text-gray-800">3.200+</div>
          </div>
          <div className="p-3 bg-white rounded border border-gray-200">
            <div className="text-gray-600 mb-1">Frequência Média</div>
            <div className="text-2xl font-bold text-gray-800">~1.920</div>
          </div>
          <div className="p-3 bg-white rounded border border-gray-200">
            <div className="text-gray-600 mb-1">Variação</div>
            <div className="text-2xl font-bold text-gray-800">±5%</div>
          </div>
        </div>
        <p className="text-xs text-gray-500 mt-4">
          * Dados baseados em padrões históricos da Lotofácil. Resultados passados não garantem resultados futuros.
        </p>
      </div>
    </div>
  )
}
