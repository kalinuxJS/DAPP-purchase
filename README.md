# NFT Marketplace DApp

一个基于以太坊的去中心化NFT交易平台，使用 Next.js、ethers.js 和 wagmi 构建。

## 功能特性

- 🔗 **钱包连接**: 支持 MetaMask 和其他钱包连接
- 📦 **NFT上架**: 用户可以上架自己的NFT并设置价格
- 🛒 **NFT购买**: 使用ERC20代币购买上架的NFT
- 📱 **响应式设计**: 支持桌面和移动设备
- ⚡ **实时更新**: 自动刷新NFT列表和状态

## 技术栈

- **前端框架**: Next.js 14
- **区块链交互**: ethers.js 6, wagmi
- **样式**: Tailwind CSS
- **类型安全**: TypeScript
- **状态管理**: TanStack Query

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 环境配置

复制 `env.example` 文件为 `.env.local` 并配置以下变量：

```bash
cp env.example .env.local
```

编辑 `.env.local` 文件，填入你的配置：

```env
# 钱包连接配置
NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=your_walletconnect_project_id

# 合约地址配置（替换为实际部署的合约地址）
NEXT_PUBLIC_NFT_MARKET_CONTRACT=0x1234567890123456789012345678901234567890
NEXT_PUBLIC_ERC20_TOKEN_CONTRACT=0x0987654321098765432109876543210987654321
NEXT_PUBLIC_NFT_CONTRACT=0x1111111111111111111111111111111111111111

# 网络配置
NEXT_PUBLIC_CHAIN_ID=1
```

### 3. 启动开发服务器

```bash
npm run dev
```

访问 [http://localhost:3000](http://localhost:3000) 查看应用。

## 合约要求

此应用需要以下智能合约：

### NFTMarket合约
- `listItem(address nftContract, uint256 tokenId, uint256 price)`: 上架NFT
- `buyItem(address nftContract, uint256 tokenId)`: 购买NFT
- `getListings()`: 获取所有上架的NFT列表
- `getListing(address nftContract, uint256 tokenId)`: 获取特定NFT的详细信息

### ERC20代币合约
- 用于支付NFT购买费用
- 需要实现标准的ERC20接口

### NFT合约
- 需要实现ERC721标准
- 需要支持 `setApprovalForAll` 和 `approve` 方法

## 使用说明

### 连接钱包
1. 点击右上角的"连接钱包"按钮
2. 选择你的钱包（推荐MetaMask）
3. 确认连接

### 上架NFT
1. 切换到"上架NFT"标签页
2. 输入NFT合约地址、Token ID和价格
3. 点击"上架NFT"按钮
4. 在钱包中确认交易

### 购买NFT
1. 在"市场"标签页浏览可用的NFT
2. 点击"购买"按钮
3. 在钱包中确认交易

## 项目结构

```
├── app/                    # Next.js 13+ App Router
│   ├── globals.css        # 全局样式
│   ├── layout.tsx         # 根布局
│   ├── page.tsx           # 主页面
│   └── providers.tsx      # 钱包和查询客户端提供者
├── components/            # React 组件
│   ├── ui/               # 基础UI组件
│   ├── WalletConnect.tsx # 钱包连接组件
│   ├── ListNFT.tsx       # NFT上架组件
│   └── NFTList.tsx       # NFT列表组件
├── hooks/                # 自定义React Hooks
│   └── useNFTMarket.ts   # NFT市场相关逻辑
├── lib/                  # 工具库
│   └── contracts.ts      # 合约ABI和地址配置
└── public/               # 静态资源
```

## 部署

### Vercel部署
1. 将代码推送到GitHub
2. 在Vercel中导入项目
3. 配置环境变量
4. 部署

### 其他平台
```bash
npm run build
npm start
```

## 注意事项

- 确保在正确的网络上部署合约
- 测试时建议使用测试网络（如Sepolia）
- 确保用户有足够的ETH支付gas费用
- 确保用户有足够的ERC20代币进行购买

## 许可证

MIT License
