'use client'

import { motion, AnimatePresence } from 'framer-motion'

export default function Message({ visible }) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          style={{
            position: 'absolute',
            bottom: '7%',
            left: 0,
            right: 0,
            textAlign: 'center',
            zIndex: 10,
            pointerEvents: 'none',
            padding: '0 1rem',
          }}
        >
          <motion.h1
            initial={{ opacity: 0, letterSpacing: '0.6em' }}
            animate={{ opacity: 1, letterSpacing: '0.04em' }}
            transition={{ duration: 2, delay: 0.2 }}
            style={{
              fontSize: 'clamp(1.8rem, 6vw, 4rem)',
              fontWeight: 700,
              background:
                'linear-gradient(135deg, #ff5fa2 0%, #ff9ecf 50%, #ffffff 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginBottom: '1rem',
              filter: 'drop-shadow(0 0 30px rgba(255, 95, 162, 0.6))',
            }}
          >
            Я тебя люблю, Кристина
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 1.4 }}
            style={{
              fontSize: 'clamp(0.85rem, 2vw, 1.15rem)',
              color: 'rgba(255, 255, 255, 0.7)',
              letterSpacing: '0.22em',
              fontWeight: 300,
            }}
          >
            21.07.2026 — день, когда всё началось
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, delay: 2.4 }}
            style={{
              fontSize: 'clamp(0.75rem, 1.5vw, 0.95rem)',
              color: 'rgba(255, 255, 255, 0.45)',
              letterSpacing: '0.15em',
              marginTop: '1.2rem',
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