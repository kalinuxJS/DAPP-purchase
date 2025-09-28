'use client'

import { useState, useEffect } from 'react'
import { ethers } from 'ethers'
import { Button } from './ui/Button'

declare global {
  interface Window {
    ethereum?: any
  }
}

export function WalletConnect() {
  const [account, setAccount] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    // 检查是否已经连接
    if (window.ethereum) {
      window.ethereum.request({ method: 'eth_accounts' })
        .then((accounts: string[]) => {
          if (accounts.length > 0) {
            setAccount(accounts[0])
          }
        })
        .catch(console.error)
    }
  }, [])

  const connectWallet = async () => {
    if (!window.ethereum) {
      alert('请安装MetaMask钱包')
      return
    }

    try {
      setLoading(true)
      const accounts = await window.ethereum.request({
        method: 'eth_requestAccounts'
      })
      
      if (accounts.length > 0) {
        setAccount(accounts[0])
      }
    } catch (error) {
      console.error('连接钱包失败:', error)
      alert('连接钱包失败')
    } finally {
      setLoading(false)
    }
  }

  const disconnectWallet = () => {
    setAccount(null)
  }

  if (account) {
    return (
      <div className="flex items-center gap-4">
        <div className="text-sm text-gray-600">
          已连接: {account.slice(0, 6)}...{account.slice(-4)}
        </div>
        <Button onClick={disconnectWallet} variant="secondary">
          断开连接
        </Button>
      </div>
    )
  }

  return (
    <Button onClick={connectWallet} disabled={loading}>
      {loading ? '连接中...' : '连接钱包'}
    </Button>
  )
}
