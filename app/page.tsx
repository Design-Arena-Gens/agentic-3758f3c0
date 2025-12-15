'use client'

import { useState } from 'react'
import { Shuffle, Settings, Download, TrendingUp, Grid3x3, Filter } from 'lucide-react'
import NumberSelector from './components/NumberSelector'
import GameGenerator from './components/GameGenerator'
import ClosureSystem from './components/ClosureSystem'
import UnfoldingSystem from './components/UnfoldingSystem'
import FilterSystem from './components/FilterSystem'
import Statistics from './components/Statistics'

type TabType = 'generator' | 'closure' | 'unfolding' | 'filters' | 'statistics'

export default function Home() {
  const [activeTab, setActiveTab] = useState<TabType>('generator')

  const tabs = [
    { id: 'generator' as TabType, label: 'Gerador', icon: Shuffle },
    { id: 'closure' as TabType, label: 'Fechamentos', icon: Grid3x3 },
    { id: 'unfolding' as TabType, label: 'Desdobramentos', icon: TrendingUp },
    { id: 'filters' as TabType, label: 'Filtros', icon: Filter },
    { id: 'statistics' as TabType, label: 'Estatísticas', icon: Settings },
  ]

  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold text-blue-900 mb-2">
            🎰 Lotofácil Pro
          </h1>
          <p className="text-gray-600 text-lg">
            Sistema Completo de Geração de Apostas
          </p>
        </header>

        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <nav className="flex flex-wrap border-b border-gray-200">
            {tabs.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 font-medium transition-all ${
                    activeTab === tab.id
                      ? 'bg-blue-900 text-white border-b-4 border-blue-600'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-blue-900'
                  }`}
                >
                  <Icon size={20} />
                  {tab.label}
                </button>
              )
            })}
          </nav>

          <div className="p-8">
            {activeTab === 'generator' && <GameGenerator />}
            {activeTab === 'closure' && <ClosureSystem />}
            {activeTab === 'unfolding' && <UnfoldingSystem />}
            {activeTab === 'filters' && <FilterSystem />}
            {activeTab === 'statistics' && <Statistics />}
          </div>
        </div>

        <footer className="text-center mt-8 text-gray-500 text-sm">
          <p>© 2024 Lotofácil Pro - Sistema de Geração Inteligente de Apostas</p>
          <p className="mt-1">Jogue com responsabilidade. Maiores de 18 anos.</p>
        </footer>
      </div>
    </main>
  )
}
