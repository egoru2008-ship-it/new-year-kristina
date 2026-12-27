'use client'

import { motion, AnimatePresence } from 'framer-motion'

export default function Message({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 1.4, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-end',
            alignItems: 'center',
            textAlign: 'center',
            padding: '0 16px calc(env(safe-area-inset-bottom, 0px) + 28px)',
            zIndex: 10,
            pointerEvents: 'none',
          }}
        >
          <motion.h1
            initial={{ opacity: 0, letterSpacing: '0.35em' }}
            animate={{ opacity: 1, letterSpacing: '0.03em' }}
            transition={{ duration: 1.8, delay: 0.2 }}
            style={{
              fontSize: 'clamp(1.65rem, 6.5vw, 3.8rem)',
              lineHeight: 1.2,
              fontWeight: 700,
              background:
                'linear-gradient(135deg, #ff5fa2 0%, #ff9ecf 55%, #ffffff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: '0.55rem',
              filter: 'drop-shadow(0 0 24px rgba(255, 95, 162, 0.55))',
            }}
          >
            Я тебя люблю, Кристина
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, delay: 1.1 }}
            style={{
              fontSize: 'clamp(0.78rem, 3vw, 1.1rem)',
              color: 'rgba(255, 255, 255, 0.78)',
              letterSpacing: '0.14em',
              fontWeight: 300,
            }}
          >
            21.07.2026 — день, когда всё началось
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.4, delay: 1.8 }}
            style={{
              fontSize: 'clamp(0.72rem, 2.5vw, 0.92rem)',
              color: 'rgba(255, 255, 255, 0.5)',
              letterSpacing: '0.12em',
              marginTop: '0.55rem',
              fontStyle: 'italic',
            }}
          >
            Ты — моя вселенная ✨
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}