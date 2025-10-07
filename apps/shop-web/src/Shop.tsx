import React, { useState } from 'react'

interface CoffeeItem {
  id: number
  name: string
  description: string
  price: number
  image: string
  inStock: boolean
}

const Shop: React.FC = () => {
  const [items] = useState<CoffeeItem[]>([
    {
      id: 1,
      name: "Coffee",
      description: "프리미엄 원두로 만든 신선하고 맛있는 커피",
      price: 0.001, // 0.001 ETH
      image: "☕",
      inStock: true
    }
  ])

  const [purchasing, setPurchasing] = useState<number | null>(null)

  const handleBuy = async (item: CoffeeItem) => {
    if (!item.inStock) {
      alert('현재 재고가 없습니다.')
      return
    }

    setPurchasing(item.id)
    
    try {
      // 실제 구매 로직은 여기에 구현
      // 현재는 시뮬레이션
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      alert(`${item.name}을(를) ${item.price} ETH에 구매했습니다!`)
    } catch (error) {
      console.error('구매 실패:', error)
      alert('구매에 실패했습니다.')
    } finally {
      setPurchasing(null)
    }
  }

  const formatPrice = (price: number) => {
    return `${price} ETH`
  }

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <h1 style={{ 
        textAlign: 'center', 
        marginBottom: '30px',
        color: '#333',
        fontSize: '2.5rem'
      }}>
        🛒 Coffee Shop
      </h1>
      
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
        gap: '20px',
        marginTop: '20px'
      }}>
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              border: '1px solid #ddd',
              borderRadius: '12px',
              padding: '20px',
              backgroundColor: '#fff',
              boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
              transition: 'transform 0.2s ease',
              opacity: item.inStock ? 1 : 0.6
            }}
            onMouseEnter={(e) => {
              if (item.inStock) {
                e.currentTarget.style.transform = 'translateY(-5px)'
                e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.15)'
              }
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'translateY(0)'
              e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.1)'
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: '15px' }}>
              <div style={{ fontSize: '3rem', marginBottom: '10px' }}>
                {item.image}
              </div>
              <h3 style={{ 
                margin: '0 0 10px 0', 
                color: '#333',
                fontSize: '1.5rem'
              }}>
                {item.name}
              </h3>
              <p style={{ 
                color: '#666', 
                fontSize: '0.9rem',
                lineHeight: '1.4',
                margin: '0 0 15px 0'
              }}>
                {item.description}
              </p>
            </div>
            
            <div style={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              marginBottom: '15px'
            }}>
              <span style={{ 
                fontSize: '1.2rem', 
                fontWeight: 'bold',
                color: '#2c5aa0'
              }}>
                {formatPrice(item.price)}
              </span>
              <span style={{ 
                fontSize: '0.8rem',
                color: item.inStock ? '#28a745' : '#dc3545',
                fontWeight: 'bold'
              }}>
                {item.inStock ? '재고 있음' : '품절'}
              </span>
            </div>
            
            <button
              onClick={() => handleBuy(item)}
              disabled={!item.inStock || purchasing === item.id}
              style={{
                width: '100%',
                padding: '12px',
                fontSize: '1rem',
                fontWeight: 'bold',
                backgroundColor: item.inStock ? '#007bff' : '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                cursor: item.inStock && purchasing !== item.id ? 'pointer' : 'not-allowed',
                opacity: item.inStock && purchasing !== item.id ? 1 : 0.6,
                transition: 'all 0.2s ease'
              }}
              onMouseEnter={(e) => {
                if (item.inStock && purchasing !== item.id) {
                  e.currentTarget.style.backgroundColor = '#0056b3'
                }
              }}
              onMouseLeave={(e) => {
                if (item.inStock && purchasing !== item.id) {
                  e.currentTarget.style.backgroundColor = '#007bff'
                }
              }}
            >
              {purchasing === item.id ? '구매 중...' : 
               !item.inStock ? '품절' : 'Buy Now'}
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Shop
