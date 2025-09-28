'use client'

// import { useAccount } from 'wagmi'
import { useNFTMarket } from '@/hooks/useNFTMarket'
import { Button } from './ui/Button'
import { NFTListing } from '@/lib/contracts'
import { useState } from 'react'

interface NFTItemProps {
  listing: NFTListing
  onBuy: (nftContract: string, tokenId: string, price: string) => Promise<void>
  loading: boolean
}

function NFTItem({ listing, onBuy, loading }: NFTItemProps) {
  const [buying, setBuying] = useState(false)

  const handleBuy = async () => {
    try {
      setBuying(true)
      await onBuy(listing.nftContract, listing.tokenId, listing.price)
    } catch (error) {
      console.error('购买失败:', error)
    } finally {
      setBuying(false)
    }
  }

  return (
    <div className="card hover:shadow-lg transition-shadow duration-200">
      <div className="space-y-3">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-semibold text-lg">NFT #{listing.tokenId}</h3>
            <p className="text-sm text-gray-600">合约: {listing.nftContract.slice(0, 6)}...{listing.nftContract.slice(-4)}</p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-primary-600">{listing.price} ETH</p>
            <p className="text-sm text-gray-500">卖家: {listing.seller.slice(0, 6)}...{listing.seller.slice(-4)}</p>
          </div>
        </div>
        
        <div className="flex justify-between items-center">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            listing.active 
              ? 'bg-green-100 text-green-800' 
              : 'bg-red-100 text-red-800'
          }`}>
            {listing.active ? '可购买' : '已售出'}
          </span>
          
          {listing.active && (
            <Button
              onClick={handleBuy}
              disabled={loading || buying}
              className="btn-primary"
            >
              {buying ? '购买中...' : '购买'}
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}

export function NFTList() {
  const { listings, loading, buyNFT } = useNFTMarket()

  // 移除钱包连接检查，直接显示列表

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">NFT市场</h2>
        <div className="text-sm text-gray-600">
          共 {listings.length} 个NFT
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
          <span className="ml-2 text-gray-600">加载中...</span>
        </div>
      ) : listings.length === 0 ? (
        <div className="card text-center py-12">
          <div className="text-gray-400 mb-4">
            <svg className="mx-auto h-12 w-12" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">暂无NFT</h3>
          <p className="text-gray-500">市场上还没有NFT，成为第一个上架NFT的人吧！</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {listings.map((listing, index) => (
            <NFTItem
              key={`${listing.nftContract}-${listing.tokenId}-${index}`}
              listing={listing}
              onBuy={buyNFT}
              loading={loading}
            />
          ))}
        </div>
      )}
    </div>
  )
}
