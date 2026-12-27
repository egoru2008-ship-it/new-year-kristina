'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Message({ visible }) {
  const [open, setOpen] = useState(false)

  return (
    <>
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
              padding: '0 16px calc(env(safe-area-inset-bottom, 0px) + 24px)',
              zIndex: 10,
              pointerEvents: 'none',
            }}
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: [0.35, 0.8, 0.35] }}
              transition={{ duration: 3, repeat: Infinity, delay: 2 }}
              style={{
                fontSize: 'clamp(0.7rem, 2.4vw, 0.85rem)',
                color: 'rgba(255, 255, 255, 0.65)',
                letterSpacing: '0.12em',
                marginBottom: '0.7rem',
              }}
            >
              ✨ нажми на экран — загадай желание
            </motion.p>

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
                marginBottom: '0.45rem',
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
                fontSize: 'clamp(0.78rem, 3vw, 1.05rem)',
                color: 'rgba(255, 255, 255, 0.78)',
                letterSpacing: '0.14em',
                fontWeight: 300,
                marginBottom: '1rem',
              }}
            >
              21.07.2026 — день, когда всё началось
            </motion.p>

            <motion.button
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 1.9 }}
              whileTap={{ scale: 0.95 }}
              onClick={(e) => {
                e.stopPropagation()
                setOpen(true)
              }}
              style={{
                pointerEvents: 'auto',
                padding: '11px 22px',
                borderRadius: '999px',
                border: '1px solid rgba(255, 158, 210, 0.45)',
                background: 'rgba(255, 95, 162, 0.14)',
                backdropFilter: 'blur(14px)',
                WebkitBackdropFilter: 'blur(14px)',
                color: '#fff',
                fontSize: 'clamp(0.82rem, 2.8vw, 0.95rem)',
                letterSpacing: '0.08em',
                cursor: 'pointer',
                boxShadow: '0 0 24px rgba(255, 95, 162, 0.25)',
              }}
            >
              Открыть письмо 💌
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              zIndex: 30,
              background: 'rgba(4, 2, 14, 0.68)',
              backdropFilter: 'blur(8px)',
              WebkitBackdropFilter: 'blur(8px)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '18px',
            }}
          >
            <motion.div
              initial={{ opacity: 0, y: 26, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.96 }}
              transition={{ duration: 0.35 }}
              onClick={(e) => e.stopPropagation()}
              style={{
                maxWidth: '440px',
                width: '100%',
                maxHeight: '82dvh',
                overflowY: 'auto',
                borderRadius: '24px',
                padding: '28px 24px',
                background:
                  'linear-gradient(145deg, rgba(35, 16, 54, 0.82), rgba(16, 8, 30, 0.88))',
                border: '1px solid rgba(255, 158, 210, 0.38)',
                boxShadow:
                  '0 20px 60px rgba(0, 0, 0, 0.6), 0 0 40px rgba(255, 95, 162, 0.22)',
                color: '#fff',
                textAlign: 'left',
              }}
            >
              <div
                style={{
                  fontSize: '0.78rem',
                  letterSpacing: '0.2em',
                  textTransform: 'uppercase',
                  color: '#ff9ecf',
                  marginBottom: '14px',
                }}
              >
                Для тебя ✨
              </div>

              <h2
                style={{
                  fontSize: 'clamp(1.25rem, 4.5vw, 1.65rem)',
                  marginBottom: '14px',
                  lineHeight: 1.3,
                }}
              >
                С Новым годом, любимая Кристина
              </h2>

              <p
                style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.7,
                  color: 'rgba(255, 255, 255, 0.82)',
                  marginBottom: '14px',
                }}
              >
                Пусть новый год принесёт тебе столько счастья, сколько звёзд на этом небе.
                Спасибо, что 21.07.2026 стала моей вселенной и моим самым тёплым чудом.
              </p>

              <p
                style={{
                  fontSize: '0.95rem',
                  lineHeight: 1.7,
                  color: 'rgba(255, 255, 255, 0.72)',
                  marginBottom: '22px',
                }}
              >
                Пусть все мечты сбываются, глаза всегда сияют, а рядом всегда буду я. ❤️
              </p>

              <button
                onClick={() => setOpen(false)}
                style={{
                  width: '100%',
                  padding: '12px 18px',
                  borderRadius: '999px',
                  border: 'none',
                  background: 'linear-gradient(135deg, #ff5fa2, #b65cff)',
                  color: '#fff',
                  fontSize: '0.92rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                  letterSpacing: '0.04em',
                }}
              >
                Обнять тебя 🤍
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}