import { useState } from 'react'
import { WalletConnect } from '../components/WalletConnect'
import { ListNFT } from '../components/ListNFT'
import { NFTList } from '../components/NFTList'

export default function Home() {
  const [activeTab, setActiveTab] = useState<'market' | 'list'>('market')

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 头部导航 */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">NFT Marketplace</h1>
            </div>
            <WalletConnect />
          </div>
        </div>
      </header>

      {/* 主要内容区域 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 标签页导航 */}
        <div className="mb-8">
          <nav className="flex space-x-8">
            <button
              onClick={() => setActiveTab('market')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'market'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              市场
            </button>
            <button
              onClick={() => setActiveTab('list')}
              className={`py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'list'
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              上架NFT
            </button>
          </nav>
        </div>

        {/* 内容区域 */}
        <div>
          {activeTab === 'market' && <NFTList />}
          {activeTab === 'list' && <ListNFT />}
        </div>
      </main>

      {/* 页脚 */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500">
            <p>© 2024 NFT Marketplace. 基于以太坊的去中心化NFT交易平台</p>
            <p className="mt-2 text-sm">
              使用 ethers.js 构建
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
