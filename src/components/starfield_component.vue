<script setup lang="ts">
import { onMounted, onBeforeUnmount, ref } from 'vue'

interface Star {
  x: number
  y: number
  r: number
  speed: number
  phase: number
}

const DENSITY = 0.00012 // estrellas por px²

const canvas = ref<HTMLCanvasElement | null>(null)
let ctx: CanvasRenderingContext2D | null = null
let stars: Star[] = []
let frame = 0
let w = 0
let h = 0

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

function createStars(): Star[] {
  const count = Math.round(w * h * DENSITY)
  return Array.from({ length: count }, () => {
    const r = 0.3 + Math.random() * 1.4
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      r,
      speed: r * 0.12,
      phase: Math.random() * Math.PI * 2,
    }
  })
}

function resize() {
  const el = canvas.value
  if (!el) return
  const dpr = window.devicePixelRatio || 1
  w = window.innerWidth
  h = window.innerHeight
  el.width = w * dpr
  el.height = h * dpr
  ctx = el.getContext('2d')
  ctx?.setTransform(dpr, 0, 0, dpr, 0, 0)
  stars = createStars()
  if (reduceMotion) draw(0)
}

function draw(t: number) {
  if (!ctx) return
  ctx.clearRect(0, 0, w, h)

  for (const s of stars) {
    if (!reduceMotion) {
      s.x -= s.speed
      s.y += s.speed * 0.3
      if (s.x < -2) s.x = w + 2
      if (s.y > h + 2) s.y = -2
    }
    const alpha = 0.55 + 0.45 * Math.sin(t * 0.002 + s.phase)
    ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`
    ctx.beginPath()
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
    ctx.fill()
  }
}

function loop(t: number) {
  draw(t)
  frame = requestAnimationFrame(loop)
}

onMounted(() => {
  resize()
  window.addEventListener('resize', resize)
  if (!reduceMotion) frame = requestAnimationFrame(loop)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(frame)
  window.removeEventListener('resize', resize)
})
</script>

<template>
  <canvas ref="canvas" class="starfield" aria-hidden="true" />
</template>

<style scoped>
.starfield {
  position: fixed;
  inset: 0;
  width: 100%;
  height: 100%;
  z-index: -1;
  pointer-events: none;
  background: radial-gradient(ellipse at bottom, var(--blue-2) 0%, var(--blue-1) 100%);
}
</style>
