import { useEffect, useState } from 'react'
import { useSpring } from 'framer-motion'

export default function AnimatedCounter({ value, suffix = '' }) {
  const [display, setDisplay] = useState(0)
  const spring = useSpring(0, { stiffness: 60, damping: 20 })

  useEffect(() => {
    spring.set(value)
    const unsub = spring.on('change', (v) => setDisplay(Math.round(v)))
    return () => unsub()
  }, [value, spring])

  return (
    <span>
      {display}
      {suffix}
    </span>
  )
}
