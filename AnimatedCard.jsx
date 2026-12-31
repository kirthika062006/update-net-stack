import { useEffect, useRef, useState } from 'react'

function AnimatedCard({ children, index }) {
  const cardRef = useRef(null)
  const [visible, setVisible] = useState(false)

  const direction = index % 3 === 0
    ? 'slide-left'
    : index % 3 === 1
      ? 'bounce-up'
      : 'slide-right'

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.15 }
    )

    if (cardRef.current) {
      observer.observe(cardRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={cardRef}
      className={`animated-card ${direction} ${visible ? 'is-visible' : ''}`}
    >
      {children}
    </div>
  )
}

export default AnimatedCard