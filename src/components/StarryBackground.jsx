import { useMemo } from 'react'
import './styles/StarryBackground.css'

function generateStars(count) {
  const stars = []
  for (let i = 0; i < count; i++) {
    const size = Math.random() * 3 + 2
    const duration = Math.random() * 10 + 15
    stars.push({
      id: i,
      top: Math.random() * 100,
      size,
      duration,
      // 负 delay，让每颗星看起来已经在运动中，均匀分布在屏幕各位置
      delay: -(Math.random() * duration),
    })
  }
  return stars
}

export default function StarryBackground() {
  const stars = useMemo(() => generateStars(50), [])

  return (
    <div className="starry-bg">
      {stars.map(star => (
        <div
          key={star.id}
          className="star"
          style={{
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
