import React, { useState, useEffect } from 'react'
import { EthereumProvider } from '@walletconnect/ethereum-provider'

const ConnectWallet: React.FC = () => {
  const [isConnecting, setIsConnecting] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const [account, setAccount] = useState<string | null>(null)
  const [provider, setProvider] = useState<EthereumProvider | null>(null)
  
  // WalletConnect 프로젝트 ID - 실제 ID로 교체하세요
  const projectId = '055e855397177f38b11f5d5d1fccf449'

  useEffect(() => {
    // 컴포넌트 마운트 시 기존 연결 상태 확인
    checkConnection()
  }, [])

  const checkConnection = async () => {
    try {
      const savedProvider = localStorage.getItem('walletconnect-provider')
      if (savedProvider) {
        const parsedProvider = JSON.parse(savedProvider)
        // 기존 연결이 있는지 확인하는 로직을 여기에 추가할 수 있습니다
      }
    } catch (error) {
      console.error('연결 상태 확인 실패:', error)
    }
  }

  const connectWallet = async () => {
    setIsConnecting(true)
    
    try {
      // 프로젝트 ID 확인
      if (projectId === 'YOUR_PROJECT_ID') {
        alert('WalletConnect 프로젝트 ID를 설정해주세요!\n\n1. https://cloud.walletconnect.com/ 에서 프로젝트 생성\n2. ConnectWallet.tsx 파일에서 YOUR_PROJECT_ID를 실제 ID로 교체')
        setIsConnecting(false)
        return
      }

      console.log('WalletConnect 초기화 시작...')
      
      // WalletConnect v2 Ethereum Provider 생성
      const ethereumProvider = await EthereumProvider.init({
        projectId: "055e855397177f38b11f5d5d1fccf449",
        chains: [8453], // Base Mainnet
        showQrModal: true,
        rpcMap: {
          8453: 'https://mainnet.base.org'
        },
        metadata: {
          name: 'Shop Web',
          description: 'Shop Web Application',
          url: 'https://localhost:5173',
          icons: ['https://avatars.githubusercontent.com/u/37784886']
        }
      })

      console.log('WalletConnect 초기화 완료')

      // 이벤트 리스너 등록
      ethereumProvider.on('connect', (connectInfo) => {
        console.log('WalletConnect 연결됨:', connectInfo)
        
      })

      ethereumProvider.on('disconnect', () => {
        console.log('WalletConnect 연결 해제됨')
        setAccount(null)
        setIsConnected(false)
        setProvider(null)
        localStorage.removeItem('walletconnect-provider')
      })

      ethereumProvider.on('accountsChanged', (accounts) => {
        console.log('계정 변경됨:', accounts)
        if (accounts && accounts.length > 0) {
          setAccount(accounts[0])
          setIsConnected(true)
          setProvider(ethereumProvider)
        } else {
          setAccount(null)
          setIsConnected(false)
        }
      })

      ethereumProvider.on('display_uri', (uri) => {
        console.log('WalletConnect URI:', uri)
      })

      console.log('연결 요청 시작...')
      // 연결 요청
      await ethereumProvider.connect()
      
    } catch (error) {
      console.error('지갑 연결 실패:', error)
      console.error('에러 상세:', {
        message: (error as Error).message,
        stack: (error as Error).stack,
        name: (error as Error).name
      })
      alert('지갑 연결에 실패했습니다: ' + (error as Error).message)
    } finally {
      setIsConnecting(false)
    }
  }

  const disconnectWallet = async () => {
    try {
      if (provider) {
        await provider.disconnect()
      }
    } catch (error) {
      console.error('지갑 연결 해제 실패:', error)
      alert('지갑 연결 해제에 실패했습니다.')
    }
  }

  const getShortAddress = (address: string) => {
    return `${address.slice(0, 6)}...${address.slice(-4)}`
  }

  return (
    <div style={{ margin: '20px' }}>
      {!isConnected ? (
        <button
          onClick={connectWallet}
          disabled={isConnecting}
          style={{
            padding: '12px 24px',
            fontSize: '16px',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            cursor: isConnecting ? 'not-allowed' : 'pointer',
            opacity: isConnecting ? 0.6 : 1,
          }}
        >
          {isConnecting ? '연결 중...' : 'Connect Wallet'}
        </button>
      ) : (
        <div style={{ 
          padding: '16px', 
          border: '1px solid #28a745', 
          borderRadius: '8px', 
          backgroundColor: '#f8f9fa',
          textAlign: 'center'
        }}>
          <p style={{ color: '#28a745', marginBottom: '12px', fontWeight: 'bold' }}>
            ✅ 지갑이 연결되었습니다
          </p>
          {account && (
            <div style={{ marginBottom: '12px' }}>
              <p style={{ fontSize: '12px', color: '#666', margin: '0 0 4px 0' }}>
                연결된 주소:
              </p>
              <p style={{ 
                fontSize: '16px', 
                color: '#333', 
                fontFamily: 'monospace',
                backgroundColor: '#e9ecef',
                padding: '8px',
                borderRadius: '4px',
                margin: '0 0 8px 0',
                wordBreak: 'break-all'
              }}>
                {account}
              </p>
              <p style={{ fontSize: '12px', color: '#666', margin: '0' }}>
                (단축: {getShortAddress(account)})
              </p>
            </div>
          )}
          <button
            onClick={disconnectWallet}
            style={{
              padding: '8px 16px',
              fontSize: '14px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: 'pointer',
            }}
          >
            연결 해제
          </button>
        </div>
      )}
    </div>
  )
}

export default ConnectWallet
