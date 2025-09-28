import { ethers } from 'ethers'

// NFTMarket合约ABI（简化版本，实际使用时需要完整的ABI）
export const NFTMarketABI = [
  "function listItem(address nftContract, uint256 tokenId, uint256 price) external",
  "function buyItem(address nftContract, uint256 tokenId) external payable",
  "function getListing(address nftContract, uint256 tokenId) external view returns (address seller, uint256 price, bool active)",
  "function getListings() external view returns (tuple(address nftContract, uint256 tokenId, address seller, uint256 price, bool active)[])",
  "function approve(address to, uint256 tokenId) external",
  "function setApprovalForAll(address operator, bool approved) external",
  "function ownerOf(uint256 tokenId) external view returns (address)",
  "function getApproved(uint256 tokenId) external view returns (address)",
  "function isApprovedForAll(address owner, address operator) external view returns (bool)"
]

// ERC20代币ABI（用于支付）
export const ERC20ABI = [
  "function balanceOf(address owner) external view returns (uint256)",
  "function approve(address spender, uint256 amount) external returns (bool)",
  "function allowance(address owner, address spender) external view returns (uint256)",
  "function transfer(address to, uint256 amount) external returns (bool)",
  "function transferFrom(address from, address to, uint256 amount) external returns (bool)"
]

// 合约地址（示例地址，实际使用时需要替换为真实地址）
export const CONTRACT_ADDRESSES = {
  NFTMarket: '0x1234567890123456789012345678901234567890', // 替换为实际地址
  ERC20Token: '0x0987654321098765432109876543210987654321', // 替换为实际地址
  NFTContract: '0x1111111111111111111111111111111111111111' // 替换为实际地址
}

export interface NFTListing {
  nftContract: string
  tokenId: string
  seller: string
  price: string
  active: boolean
}
