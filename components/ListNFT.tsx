'use client'

import { useState } from 'react'
// import { useAccount } from 'wagmi'
import { useNFTMarket } from '@/hooks/useNFTMarket'
import { Button } from './ui/Button'
import { CONTRACT_ADDRESSES } from '@/lib/contracts'

export function ListNFT() {
  const { listNFT, loading } = useNFTMarket()
  const [formData, setFormData] = useState({
    nftContract: CONTRACT_ADDRESSES.NFTContract,
    tokenId: '',
    price: ''
  })
  const [message, setMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!formData.tokenId || !formData.price) {
      setMessage('请填写所有必填字段')
      return
    }

    try {
      await listNFT(formData.nftContract, formData.tokenId, formData.price)
      setMessage('NFT上架成功！')
      setFormData({
        nftContract: CONTRACT_ADDRESSES.NFTContract,
        tokenId: '',
        price: ''
      })
    } catch (error) {
      setMessage(`上架失败: ${error instanceof Error ? error.message : '未知错误'}`)
    }
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  // 移除钱包连接检查，直接显示表单

  return (
    <div className="card">
      <h2 className="text-xl font-semibold mb-4">上架NFT</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="nftContract" className="block text-sm font-medium text-gray-700 mb-1">
            NFT合约地址
          </label>
          <input
            type="text"
            id="nftContract"
            name="nftContract"
            value={formData.nftContract}
            onChange={handleInputChange}
            className="input-field"
            placeholder="0x..."
            required
          />
        </div>

        <div>
          <label htmlFor="tokenId" className="block text-sm font-medium text-gray-700 mb-1">
            Token ID
          </label>
          <input
            type="text"
            id="tokenId"
            name="tokenId"
            value={formData.tokenId}
            onChange={handleInputChange}
            className="input-field"
            placeholder="输入Token ID"
            required
          />
        </div>

        <div>
          <label htmlFor="price" className="block text-sm font-medium text-gray-700 mb-1">
            价格 (ETH)
          </label>
          <input
            type="number"
            id="price"
            name="price"
            value={formData.price}
            onChange={handleInputChange}
            className="input-field"
            placeholder="0.1"
            step="0.001"
            min="0"
            required
          />
        </div>

        <Button 
          type="submit" 
          disabled={loading}
          className="w-full"
        >
          {loading ? '上架中...' : '上架NFT'}
        </Button>
      </form>

      {message && (
        <div className={`mt-4 p-3 rounded-lg ${
          message.includes('成功') 
            ? 'bg-green-100 text-green-700' 
            : 'bg-red-100 text-red-700'
        }`}>
          {message}
        </div>
      )}
    </div>
  )
}
