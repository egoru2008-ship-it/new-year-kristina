'use client'

import dynamic from 'next/dynamic'
import { useState } from 'react'
import Message from '@/components/Message'

const Scene = dynamic(() => import('@/components/Scene'), { ssr: false })

export default function Home() {
  const [showMessage, setShowMessage] = useState(false)

  return (
    <main
      style={{
        width: '100vw',
        height: '100dvh',
        position: 'relative',
        overflow: 'hidden',
        background: '#000008',
      }}
    >
      <Scene onHeartComplete={() => setShowMessage(true)} />
      <Message visible={showMessage} />
    </main>
  )
}