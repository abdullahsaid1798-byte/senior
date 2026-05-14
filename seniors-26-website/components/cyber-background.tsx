"use client"

import { useEffect, useRef, useState } from "react"
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion"

interface NetworkNode {
  x: number
  y: number
  vx: number
  vy: number
  connections: number[]
  pulsePhase: number
  size: number
}

interface Hexagon {
  x: number
  y: number
  size: number
  rotation: number
  opacity: number
  speed: number
  depth: number
}

interface DataStream {
  startX: number
  startY: number
  endX: number
  endY: number
  progress: number
  speed: number
  color: string
}

export function CyberBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const nodesRef = useRef<NetworkNode[]>([])
  const hexagonsRef = useRef<Hexagon[]>([])
  const dataStreamsRef = useRef<DataStream[]>([])
  const animationRef = useRef<number>(0)
  const timeRef = useRef<number>(0)
  
  // Mouse position for parallax
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  
  const springConfig = { damping: 25, stiffness: 150 }
  const smoothMouseX = useSpring(mouseX, springConfig)
  const smoothMouseY = useSpring(mouseY, springConfig)
  
  // Parallax transforms for different layers
  const layer1X = useTransform(smoothMouseX, [0, 1], [-15, 15])
  const layer1Y = useTransform(smoothMouseY, [0, 1], [-15, 15])
  const layer2X = useTransform(smoothMouseX, [0, 1], [-30, 30])
  const layer2Y = useTransform(smoothMouseY, [0, 1], [-30, 30])
  const layer3X = useTransform(smoothMouseX, [0, 1], [-50, 50])
  const layer3Y = useTransform(smoothMouseY, [0, 1], [-50, 50])

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX / window.innerWidth)
      mouseY.set(e.clientY / window.innerHeight)
    }
    
    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [mouseX, mouseY])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext("2d")
    if (!ctx) return

    const resizeCanvas = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
      initializeElements()
    }

    const initializeElements = () => {
      // Initialize network nodes
      const nodeCount = 40
      nodesRef.current = Array.from({ length: nodeCount }, (_, i) => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.3,
        vy: (Math.random() - 0.5) * 0.3,
        connections: [],
        pulsePhase: Math.random() * Math.PI * 2,
        size: Math.random() * 3 + 2,
      }))

      // Initialize floating hexagons
      const hexCount = 15
      hexagonsRef.current = Array.from({ length: hexCount }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 40 + 20,
        rotation: Math.random() * Math.PI * 2,
        opacity: Math.random() * 0.15 + 0.05,
        speed: Math.random() * 0.5 + 0.2,
        depth: Math.random() * 3 + 1,
      }))

      // Initialize data streams
      const streamCount = 8
      dataStreamsRef.current = Array.from({ length: streamCount }, () => createDataStream(canvas))
    }

    const createDataStream = (canvas: HTMLCanvasElement): DataStream => {
      const isHorizontal = Math.random() > 0.5
      return {
        startX: isHorizontal ? 0 : Math.random() * canvas.width,
        startY: isHorizontal ? Math.random() * canvas.height : 0,
        endX: isHorizontal ? canvas.width : Math.random() * canvas.width,
        endY: isHorizontal ? Math.random() * canvas.height : canvas.height,
        progress: 0,
        speed: Math.random() * 0.008 + 0.003,
        color: Math.random() > 0.5 ? "168, 85, 247" : "139, 92, 246",
      }
    }

    const drawPerspectiveGrid = (time: number) => {
      const gridSpacing = 80
      const perspectiveStrength = 0.3
      const waveAmplitude = 2
      const waveFrequency = 0.02
      
      ctx.strokeStyle = "rgba(139, 92, 246, 0.06)"
      ctx.lineWidth = 1

      // Horizontal lines with wave effect
      for (let y = 0; y < canvas.height + gridSpacing; y += gridSpacing) {
        ctx.beginPath()
        for (let x = 0; x <= canvas.width; x += 10) {
          const wave = Math.sin(x * waveFrequency + time * 0.001) * waveAmplitude
          const perspectiveY = y + (y / canvas.height) * perspectiveStrength * 20
          if (x === 0) {
            ctx.moveTo(x, perspectiveY + wave)
          } else {
            ctx.lineTo(x, perspectiveY + wave)
          }
        }
        ctx.stroke()
      }

      // Vertical lines
      for (let x = 0; x < canvas.width + gridSpacing; x += gridSpacing) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, canvas.height)
        ctx.stroke()
      }

      // Draw glowing intersections
      ctx.fillStyle = "rgba(168, 85, 247, 0.15)"
      for (let x = 0; x < canvas.width; x += gridSpacing) {
        for (let y = 0; y < canvas.height; y += gridSpacing) {
          const pulse = Math.sin(time * 0.002 + x * 0.01 + y * 0.01) * 0.5 + 0.5
          ctx.beginPath()
          ctx.arc(x, y, 2 + pulse, 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }

    const drawHexagon = (x: number, y: number, size: number, rotation: number, opacity: number) => {
      ctx.save()
      ctx.translate(x, y)
      ctx.rotate(rotation)
      
      ctx.beginPath()
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i
        const px = size * Math.cos(angle)
        const py = size * Math.sin(angle)
        if (i === 0) {
          ctx.moveTo(px, py)
        } else {
          ctx.lineTo(px, py)
        }
      }
      ctx.closePath()
      
      // Glow effect
      ctx.strokeStyle = `rgba(168, 85, 247, ${opacity})`
      ctx.lineWidth = 2
      ctx.shadowColor = "rgba(168, 85, 247, 0.5)"
      ctx.shadowBlur = 10
      ctx.stroke()
      ctx.shadowBlur = 0
      
      // Inner hexagon
      ctx.beginPath()
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i
        const px = size * 0.6 * Math.cos(angle)
        const py = size * 0.6 * Math.sin(angle)
        if (i === 0) {
          ctx.moveTo(px, py)
        } else {
          ctx.lineTo(px, py)
        }
      }
      ctx.closePath()
      ctx.strokeStyle = `rgba(139, 92, 246, ${opacity * 0.5})`
      ctx.lineWidth = 1
      ctx.stroke()
      
      ctx.restore()
    }

    const drawNetworkNodes = (time: number) => {
      const maxDistance = 180
      
      // Update and draw connections first
      nodesRef.current.forEach((node, i) => {
        node.connections = []
        nodesRef.current.forEach((other, j) => {
          if (i !== j) {
            const dx = node.x - other.x
            const dy = node.y - other.y
            const distance = Math.sqrt(dx * dx + dy * dy)
            if (distance < maxDistance) {
              node.connections.push(j)
              const opacity = (1 - distance / maxDistance) * 0.2
              
              // Draw connection line
              ctx.beginPath()
              ctx.moveTo(node.x, node.y)
              ctx.lineTo(other.x, other.y)
              ctx.strokeStyle = `rgba(168, 85, 247, ${opacity})`
              ctx.lineWidth = 1
              ctx.stroke()
              
              // Draw data packet traveling along connection
              const packetProgress = (Math.sin(time * 0.003 + i * 0.5) + 1) / 2
              const packetX = node.x + (other.x - node.x) * packetProgress
              const packetY = node.y + (other.y - node.y) * packetProgress
              
              ctx.beginPath()
              ctx.arc(packetX, packetY, 2, 0, Math.PI * 2)
              ctx.fillStyle = `rgba(168, 85, 247, ${opacity * 2})`
              ctx.fill()
            }
          }
        })
      })

      // Draw nodes
      nodesRef.current.forEach((node, i) => {
        // Update position
        node.x += node.vx
        node.y += node.vy
        
        // Wrap around
        if (node.x < 0) node.x = canvas.width
        if (node.x > canvas.width) node.x = 0
        if (node.y < 0) node.y = canvas.height
        if (node.y > canvas.height) node.y = 0
        
        // Pulse effect
        const pulse = Math.sin(time * 0.003 + node.pulsePhase) * 0.5 + 0.5
        const size = node.size + pulse * 2
        
        // Node glow
        const gradient = ctx.createRadialGradient(node.x, node.y, 0, node.x, node.y, size * 4)
        gradient.addColorStop(0, `rgba(168, 85, 247, ${0.3 + pulse * 0.2})`)
        gradient.addColorStop(0.5, `rgba(139, 92, 246, ${0.1 + pulse * 0.1})`)
        gradient.addColorStop(1, "rgba(168, 85, 247, 0)")
        
        ctx.beginPath()
        ctx.arc(node.x, node.y, size * 4, 0, Math.PI * 2)
        ctx.fillStyle = gradient
        ctx.fill()
        
        // Node core
        ctx.beginPath()
        ctx.arc(node.x, node.y, size, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(168, 85, 247, ${0.6 + pulse * 0.4})`
        ctx.fill()
        
        // Node ring
        ctx.beginPath()
        ctx.arc(node.x, node.y, size + 3, 0, Math.PI * 2)
        ctx.strokeStyle = `rgba(139, 92, 246, ${0.3 + pulse * 0.2})`
        ctx.lineWidth = 1
        ctx.stroke()
      })
    }

    const drawDataStreams = (time: number) => {
      dataStreamsRef.current.forEach((stream, i) => {
        stream.progress += stream.speed
        
        if (stream.progress > 1) {
          dataStreamsRef.current[i] = createDataStream(canvas)
          return
        }
        
        const currentX = stream.startX + (stream.endX - stream.startX) * stream.progress
        const currentY = stream.startY + (stream.endY - stream.startY) * stream.progress
        
        // Draw stream trail
        const trailLength = 0.15
        const trailStartProgress = Math.max(0, stream.progress - trailLength)
        const trailStartX = stream.startX + (stream.endX - stream.startX) * trailStartProgress
        const trailStartY = stream.startY + (stream.endY - stream.startY) * trailStartProgress
        
        const gradient = ctx.createLinearGradient(trailStartX, trailStartY, currentX, currentY)
        gradient.addColorStop(0, `rgba(${stream.color}, 0)`)
        gradient.addColorStop(1, `rgba(${stream.color}, 0.6)`)
        
        ctx.beginPath()
        ctx.moveTo(trailStartX, trailStartY)
        ctx.lineTo(currentX, currentY)
        ctx.strokeStyle = gradient
        ctx.lineWidth = 2
        ctx.stroke()
        
        // Draw head glow
        ctx.beginPath()
        ctx.arc(currentX, currentY, 4, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${stream.color}, 0.8)`
        ctx.shadowColor = `rgba(${stream.color}, 1)`
        ctx.shadowBlur = 15
        ctx.fill()
        ctx.shadowBlur = 0
      })
    }

    const drawSecurityInterface = (time: number) => {
      // Corner brackets
      const bracketSize = 60
      const bracketThickness = 3
      const corners = [
        { x: 40, y: 40, flipX: 1, flipY: 1 },
        { x: canvas.width - 40, y: 40, flipX: -1, flipY: 1 },
        { x: 40, y: canvas.height - 40, flipX: 1, flipY: -1 },
        { x: canvas.width - 40, y: canvas.height - 40, flipX: -1, flipY: -1 },
      ]
      
      const pulse = Math.sin(time * 0.002) * 0.3 + 0.7
      ctx.strokeStyle = `rgba(168, 85, 247, ${0.3 * pulse})`
      ctx.lineWidth = bracketThickness
      
      corners.forEach((corner) => {
        ctx.beginPath()
        ctx.moveTo(corner.x, corner.y + bracketSize * corner.flipY)
        ctx.lineTo(corner.x, corner.y)
        ctx.lineTo(corner.x + bracketSize * corner.flipX, corner.y)
        ctx.stroke()
      })

      // Scanning line
      const scanY = (time * 0.05) % (canvas.height + 100) - 50
      const scanGradient = ctx.createLinearGradient(0, scanY - 30, 0, scanY + 30)
      scanGradient.addColorStop(0, "rgba(168, 85, 247, 0)")
      scanGradient.addColorStop(0.5, "rgba(168, 85, 247, 0.1)")
      scanGradient.addColorStop(1, "rgba(168, 85, 247, 0)")
      
      ctx.fillStyle = scanGradient
      ctx.fillRect(0, scanY - 30, canvas.width, 60)
    }

    const drawFloatingHexagons = (time: number) => {
      hexagonsRef.current.forEach((hex) => {
        hex.y -= hex.speed
        hex.rotation += 0.002 / hex.depth
        
        if (hex.y + hex.size < 0) {
          hex.y = canvas.height + hex.size
          hex.x = Math.random() * canvas.width
        }
        
        const parallaxX = ((smoothMouseX.get() - 0.5) * 30) / hex.depth
        const parallaxY = ((smoothMouseY.get() - 0.5) * 30) / hex.depth
        
        drawHexagon(
          hex.x + parallaxX,
          hex.y + parallaxY,
          hex.size,
          hex.rotation,
          hex.opacity / hex.depth
        )
      })
    }

    const animate = () => {
      timeRef.current += 16
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      
      drawPerspectiveGrid(timeRef.current)
      drawFloatingHexagons(timeRef.current)
      drawNetworkNodes(timeRef.current)
      drawDataStreams(timeRef.current)
      drawSecurityInterface(timeRef.current)
      
      animationRef.current = requestAnimationFrame(animate)
    }

    resizeCanvas()
    window.addEventListener("resize", resizeCanvas)
    animate()

    return () => {
      window.removeEventListener("resize", resizeCanvas)
      cancelAnimationFrame(animationRef.current)
    }
  }, [smoothMouseX, smoothMouseY])

  return (
    <div className="fixed inset-0 z-0 overflow-hidden">
      {/* Deep space gradient */}
      <div 
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at 50% 0%, rgba(88, 28, 135, 0.15) 0%, rgba(0, 0, 0, 0) 50%), radial-gradient(ellipse at 80% 80%, rgba(139, 92, 246, 0.1) 0%, rgba(0, 0, 0, 0) 40%), radial-gradient(ellipse at 20% 60%, rgba(168, 85, 247, 0.08) 0%, rgba(0, 0, 0, 0) 40%)",
        }}
      />
      
      {/* Canvas for dynamic elements */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Parallax layer 1 - Closest */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ x: layer1X, y: layer1Y }}
      >
        <div 
          className="absolute top-1/4 right-1/3 w-2 h-2 rounded-full bg-primary/40"
          style={{ boxShadow: "0 0 20px rgba(168, 85, 247, 0.6)" }}
        />
        <div 
          className="absolute bottom-1/3 left-1/4 w-3 h-3 rounded-full bg-primary/30"
          style={{ boxShadow: "0 0 25px rgba(168, 85, 247, 0.5)" }}
        />
      </motion.div>

      {/* Parallax layer 2 - Middle */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ x: layer2X, y: layer2Y }}
      >
        <motion.div
          className="absolute top-1/3 left-1/4 w-64 h-64 rounded-full blur-3xl opacity-20"
          style={{ background: "radial-gradient(circle, rgba(168, 85, 247, 0.4) 0%, transparent 70%)" }}
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.15, 0.25, 0.15],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      {/* Parallax layer 3 - Deepest */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{ x: layer3X, y: layer3Y }}
      >
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full blur-3xl opacity-15"
          style={{ background: "radial-gradient(circle, rgba(139, 92, 246, 0.4) 0%, transparent 70%)" }}
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute top-1/2 left-1/2 w-80 h-80 rounded-full blur-3xl opacity-10"
          style={{ 
            background: "radial-gradient(circle, rgba(168, 85, 247, 0.3) 0%, transparent 70%)",
            transform: "translate(-50%, -50%)",
          }}
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.08, 0.15, 0.08],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </motion.div>

      {/* Vignette overlay */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at center, transparent 0%, rgba(0, 0, 0, 0.4) 100%)",
        }}
      />
    </div>
  )
}
