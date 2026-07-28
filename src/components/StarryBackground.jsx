import { useMemo } from 'react'
import './StarryBackground.css'

function generateStars(count) {
  const stars = []
  for (let i = 0; i < count; i++) {
    const size = Math.random() * 3 + 2
    stars.push({
      id: i,
      // 星星从左侧不同位置开始
      left: Math.random() * -20 - 5,
      top: Math.random() * 100,
      size,
      duration: Math.random() * 10 + 12,
      delay: Math.random() * 15,
    })
  }
  return stars
}

export default function StarryBackground() {
  const stars = useMemo(() => generateStars(40), [])

  return (
    <div className="starry-bg">
      {stars.map(star => (
        <div
          key={star.id}
          className="star"
          style={{
            left: `${star.left}%`,
            top: `${star.top}%`,
            width: `${star.size}px`,
            height: `${star.size}px`,
            animationDuration: `${star.duration}s`,
            animationDelay: `${star.delay}s`,
          }}
        />
      ))}
      {/* 几颗固定位置的亮星 */}
      <div className="bright-star" style={{ left: '12%', top: '15%' }}></div>
      <div className="bright-star" style={{ left: '78%', top: '10%' }}></div>
      <div className="bright-star" style={{ left: '50%', top: '35%' }}></div>
      <div className="bright-star" style={{ left: '85%', top: '60%' }}></div>
      <div className="bright-star" style={{ left: '25%', top: '75%' }}></div>
      <div className="bright-star" style={{ left: '65%', top: '85%' }}></div>

      {/* 流星 */}
      <div className="shooting-star s1"></div>
      <div className="shooting-star s2"></div>
      <div className="shooting-star s3"></div>
    </div>
  )
}
