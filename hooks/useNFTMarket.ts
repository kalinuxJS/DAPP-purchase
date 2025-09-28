'use client'

import { useState, useEffect } from 'react'
import { parseEther, formatEther } from 'ethers'
import { CONTRACT_ADDRESSES, NFTListing } from '@/lib/contracts'

export function useNFTMarket() {
  // 初始化时就设置模拟数据
  const [listings, setListings] = useState<NFTListing[]>([
    {
      nftContract: CONTRACT_ADDRESSES.NFTContract,
      tokenId: '1',
      seller: '0x1234567890123456789012345678901234567890',
      price: '0.1',
      active: true
    },
    {
      nftContract: CONTRACT_ADDRESSES.NFTContract,
      tokenId: '2',
      seller: '0x0987654321098765432109876543210987654321',
      price: '0.2',
      active: true
    }
  ])
  const [loading, setLoading] = useState(false)

  // 上架NFT
  const listNFT = async (nftContract: string, tokenId: string, price: string) => {
    try {
      setLoading(true)
      
      // 模拟上架NFT
      console.log('上架NFT:', { nftContract, tokenId, price })
      
      // 添加新的NFT到列表
      const newListing: NFTListing = {
        nftContract,
        tokenId,
        seller: '0x0000000000000000000000000000000000000000', // 模拟地址
        price,
        active: true
      }
      
      setListings(prev => [...prev, newListing])
      
    } catch (error) {
      console.error('上架NFT失败:', error)
      throw error
    } finally {
      setLoading(false)
    }
  }

  // 购买NFT
  const buyNFT = async (nftContract: string, tokenId: string, price: string) => {
    try {
      setLoading(true)
      
      // 模拟购买NFT
      console.log('购买NFT:', { nftContract, tokenId, price })
      
      // 从列表中移除已购买的NFT
      setListings(prev => 
        prev.filter(listing => 
          !(listing.nftContract === nftContract && listing.tokenId === tokenId)
        )
      )
      
    } catch (error) {
      console.error('购买NFT失败:', error)
      throw error
    } finally {
      setLoading(false)
    }
  }

  return {
    listings,
    loading,
    listNFT,
    buyNFT,
    refetchListings: () => {}
  }
}