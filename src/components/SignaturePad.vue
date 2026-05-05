<script lang="ts" setup>
import { LazyBrush } from 'lazy-brush'
import { onMounted, onUnmounted, ref, watch } from 'vue'

interface Props {
  penColor?: string
  penWidth?: number
  backgroundColor?: string
}

const props = withDefaults(defineProps<Props>(), {
  penColor: '#1a1a2e',
  penWidth: 2.5,
  backgroundColor: '#ffffff',
})

const emit = defineEmits<{
  change: [hasSignature: boolean]
}>()

const containerRef = ref<HTMLDivElement | null>(null)
const canvasRef = ref<HTMLCanvasElement | null>(null)
const hasSignature = ref(false)
let ctx: CanvasRenderingContext2D | null = null
let lazy: LazyBrush | null = null
let isDrawing = false
let lastPoint = { x: 0, y: 0 }
let animationId: number | null = null

function getCanvasDimensions() {
  if (!containerRef.value) return { width: 400, height: 250 }
  return {
    width: containerRef.value.clientWidth,
    height: containerRef.value.clientHeight,
  }
}

function resizeCanvas() {
  if (!canvasRef.value || !ctx) return
  // Save current image
  const imageData = hasSignature.value ? canvasRef.value.toDataURL() : null

  const { width, height } = getCanvasDimensions()
  const dpr = window.devicePixelRatio || 1
  canvasRef.value.width = width * dpr
  canvasRef.value.height = height * dpr
  canvasRef.value.style.width = `${width}px`
  canvasRef.value.style.height = `${height}px`
  ctx.scale(dpr, dpr)
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'

  // Fill background
  ctx.fillStyle = props.backgroundColor
  ctx.fillRect(0, 0, width, height)

  // Restore image if we had one
  if (imageData) {
    const img = new Image()
    img.onload = () => {
      ctx!.drawImage(img, 0, 0, width, height)
    }
    img.src = imageData
  }
}

function getPointFromEvent(e: MouseEvent | Touch): { x: number; y: number } {
  const rect = canvasRef.value!.getBoundingClientRect()
  return {
    x: e.clientX - rect.left,
    y: e.clientY - rect.top,
  }
}

function startDrawing(point: { x: number; y: number }) {
  isDrawing = true
  lastPoint = point
  lazy?.update(point)
}

function draw(point: { x: number; y: number }) {
  if (!isDrawing || !ctx) return
  lazy?.update(point)
  const brush = lazy?.getBrushCoordinates() ?? point

  ctx.strokeStyle = props.penColor
  ctx.lineWidth = props.penWidth
  ctx.beginPath()
  ctx.moveTo(lastPoint.x, lastPoint.y)
  ctx.lineTo(brush.x, brush.y)
  ctx.stroke()

  lastPoint = brush
  if (!hasSignature.value) {
    hasSignature.value = true
    emit('change', true)
  }
}

function stopDrawing() {
  isDrawing = false
}

// Mouse events
function onMouseDown(e: MouseEvent) {
  startDrawing(getPointFromEvent(e))
}
function onMouseMove(e: MouseEvent) {
  draw(getPointFromEvent(e))
}
function onMouseUp() {
  stopDrawing()
}
function onMouseLeave() {
  stopDrawing()
}

// Touch events
function onTouchStart(e: TouchEvent) {
  e.preventDefault()
  if (e.touches.length === 1) {
    startDrawing(getPointFromEvent(e.touches[0]!))
  }
}
function onTouchMove(e: TouchEvent) {
  e.preventDefault()
  if (e.touches.length === 1) {
    draw(getPointFromEvent(e.touches[0]!))
  }
}
function onTouchEnd(e: TouchEvent) {
  e.preventDefault()
  stopDrawing()
}

function clear() {
  if (!ctx || !canvasRef.value) return
  const { width, height } = getCanvasDimensions()
  ctx.fillStyle = props.backgroundColor
  ctx.fillRect(0, 0, width, height)
  hasSignature.value = false
  emit('change', false)
}

function toDataURL(type: 'image/png' | 'image/jpeg' | 'image/svg+xml' = 'image/png', quality = 0.92): string | null {
  if (!canvasRef.value || !hasSignature.value) return null
  return canvasRef.value.toDataURL(type, quality)
}

function toBlob(type: 'image/png' | 'image/jpeg' = 'image/png', quality = 0.92): Promise<Blob | null> {
  return new Promise((resolve) => {
    if (!canvasRef.value || !hasSignature.value) {
      resolve(null)
      return
    }
    canvasRef.value.toBlob((blob) => resolve(blob), type, quality)
  })
}

function isEmpty(): boolean {
  return !hasSignature.value
}

defineExpose({ clear, toDataURL, toBlob, isEmpty })

let resizeObserver: ResizeObserver | null = null

onMounted(() => {
  if (!canvasRef.value) return
  ctx = canvasRef.value.getContext('2d')!
  lazy = new LazyBrush({ enabled: true, radius: 2 })

  resizeCanvas()

  resizeObserver = new ResizeObserver(() => {
    resizeCanvas()
  })
  if (containerRef.value) {
    resizeObserver.observe(containerRef.value)
  }
})

onUnmounted(() => {
  if (animationId) cancelAnimationFrame(animationId)
  resizeObserver?.disconnect()
})

watch(() => props.backgroundColor, () => {
  if (ctx && canvasRef.value && !hasSignature.value) {
    const { width, height } = getCanvasDimensions()
    ctx.fillStyle = props.backgroundColor
    ctx.fillRect(0, 0, width, height)
  }
})
</script>

<template>
  <div ref="containerRef" class="signature-pad-container">
    <canvas
      ref="canvasRef"
      class="signature-pad-canvas"
      @mousedown="onMouseDown"
      @mousemove="onMouseMove"
      @mouseup="onMouseUp"
      @mouseleave="onMouseLeave"
      @touchstart="onTouchStart"
      @touchmove="onTouchMove"
      @touchend="onTouchEnd"
      @touchcancel="onTouchEnd"
    />
  </div>
</template>

<style scoped>
.signature-pad-container {
  width: 100%;
  height: 100%;
  position: relative;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
}

.signature-pad-canvas {
  display: block;
  width: 100%;
  height: 100%;
  cursor: crosshair;
  border-radius: inherit;
}
</style>
