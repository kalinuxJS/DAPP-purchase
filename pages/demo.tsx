import { WalletConnect } from '../components/WalletConnect'
import { ListNFT } from '../components/ListNFT'
import { NFTList } from '../components/NFTList'

export default function DemoPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* 头部导航 */}
      <header className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold text-gray-900">NFT Marketplace 演示</h1>
            </div>
            <WalletConnect />
          </div>
        </div>
      </header>

      {/* 主要内容区域 */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* 功能说明 */}
        <div className="mb-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h2 className="text-lg font-semibold text-blue-900 mb-2">🎯 功能演示</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-blue-800">
            <div className="flex items-center">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
              连接MetaMask钱包
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
              上架NFT并设置价格
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
              浏览和购买NFT
            </div>
          </div>
        </div>

        {/* 两个主要功能区域 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* NFT市场 */}
          <div>
            <NFTList />
          </div>
          
          {/* 上架NFT */}
          <div>
            <ListNFT />
          </div>
        </div>

        {/* 技术说明 */}
        <div className="mt-12 bg-gray-100 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">🔧 技术实现</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-gray-700">
            <div>
              <h4 className="font-medium mb-2">前端技术栈</h4>
              <ul className="space-y-1">
                <li>• Next.js 12 (React框架)</li>
                <li>• TypeScript (类型安全)</li>
                <li>• Tailwind CSS (样式框架)</li>
                <li>• ethers.js (区块链交互)</li>
              </ul>
            </div>
            <div>
              <h4 className="font-medium mb-2">主要功能</h4>
              <ul className="space-y-1">
                <li>• MetaMask钱包连接</li>
                <li>• NFT上架和定价</li>
                <li>• ERC20代币支付</li>
                <li>• 实时状态更新</li>
              </ul>
            </div>
          </div>
        </div>
      </main>

      {/* 页脚 */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-500">
            <p>© 2024 NFT Marketplace Demo. 基于以太坊的去中心化NFT交易平台</p>
            <p className="mt-2 text-sm">
              使用 ethers.js 构建 | 支持 MetaMask 钱包
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
