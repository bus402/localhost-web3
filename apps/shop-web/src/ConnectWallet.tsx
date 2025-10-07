import React, { useState, useEffect } from 'react'
import { EthereumProvider } from '@walletconnect/ethereum-provider'
import { createSigner, withPaymentInterceptor } from 'x402-axios'
import axios from 'axios'
import { createWalletClient, http } from 'viem'
import { base } from 'viem/chains'

interface ConnectWalletProps {
  onWalletConnect: (x402Axios: any) => void
}

const ConnectWallet: React.FC<ConnectWalletProps> = ({ onWalletConnect }) => {
  const [isConnecting, setIsConnecting] = useState(false)
  const [isConnected, setIsConnected] = useState(false)
  const [account, setAccount] = useState<string | null>(null)
  const [provider, setProvider] = useState<EthereumProvider | null>(null)
  const [x402Axios, setX402Axios] = useState<any>(null)
  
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
          8453: 'https://rpc.ankr.com/base'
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
          
          // x402 axios 인스턴스 생성
          try {
            const client = createWalletClient({
              account: ethereumProvider.accounts[0],
              chain: base,
              transport: http()
            })
            const x402AxiosInstance = withPaymentInterceptor(axios.create({
              baseURL:'https://rpc.ankr.com/base'
            }), client)
            setX402Axios(x402AxiosInstance)
            console.log('x402 axios 인스턴스 생성 완료')
            onWalletConnect(x402AxiosInstance)
          } catch (error) {
            console.error('x402 axios 인스턴스 생성 실패:', error as Error)
            onWalletConnect(null)
          }
        } else {
          setAccount(null)
          setIsConnected(false)
          setX402Axios(null)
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
    <div style={{ 
      display: 'flex', 
      justifyContent: 'center', 
      alignItems: 'center', 
      minHeight: '100vh',
      backgroundColor: '#f8f9fa'
    }}>
      <div style={{ textAlign: 'center' }}>
        <h1 style={{ 
          marginBottom: '30px', 
          color: '#333',
          fontSize: '2.5rem'
        }}>
          🛒 Coffee Shop
        </h1>
        <p style={{ 
          marginBottom: '30px', 
          color: '#666',
          fontSize: '1.2rem'
        }}>
          지갑을 연결하여 쇼핑을 시작하세요
        </p>
        <button
          onClick={connectWallet}
          disabled={isConnecting}
          style={{
            padding: '15px 30px',
            fontSize: '18px',
            fontWeight: 'bold',
            backgroundColor: '#007bff',
            color: 'white',
            border: 'none',
            borderRadius: '12px',
            cursor: isConnecting ? 'not-allowed' : 'pointer',
            opacity: isConnecting ? 0.6 : 1,
            boxShadow: '0 4px 12px rgba(0,123,255,0.3)',
            transition: 'all 0.2s ease'
          }}
          onMouseEnter={(e) => {
            if (!isConnecting) {
              e.currentTarget.style.backgroundColor = '#0056b3'
              e.currentTarget.style.transform = 'translateY(-2px)'
            }
          }}
          onMouseLeave={(e) => {
            if (!isConnecting) {
              e.currentTarget.style.backgroundColor = '#007bff'
              e.currentTarget.style.transform = 'translateY(0)'
            }
          }}
        >
          {isConnecting ? '연결 중...' : 'Connect Wallet'}
        </button>
      </div>
    </div>
  )
}

export default ConnectWallet
