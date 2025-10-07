import React, { useState } from 'react'
import ConnectWallet from './ConnectWallet'
import Shop from './Shop'

function App() {
  const [isWalletConnected, setIsWalletConnected] = useState(false)
  const [x402Axios, setX402Axios] = useState<any>(null)

  const handleWalletConnect = (x402AxiosInstance: any) => {
    setX402Axios(x402AxiosInstance)
    setIsWalletConnected(true)
  }

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f8f9fa' }}>
      {!isWalletConnected ? (
        <ConnectWallet onWalletConnect={handleWalletConnect} />
      ) : (
        <Shop x402Axios={x402Axios} />
      )}
    </div>
  )
}

export default App
