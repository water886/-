import React, { useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowUpRight,
  Camera,
  Contact,
  Cpu,
  Layers3,
  Mail,
  MapPin,
  MousePointer2,
  Palette,
  Phone,
  Sparkles,
  Video,
} from 'lucide-react'
import './styles.css'

// 前置加载页配置：修改这里即可换背景、颜色、文字和动效节奏
const preloaderConfig = {
  text: '比度制作',
  background: '#02030f',
  color: '#ffffff',
  accent: '#0328ff',
  fadeDuration: 860,
  minVisibleTime: 1400,
}

const photoCaseImages = [
  './assets/projects/coffee-04.jpg',
  './assets/projects/coffee-02.jpg',
  './assets/projects/coffee-01.jpg',
  './assets/projects/coffee-03.jpg',
  './assets/projects/coffee-10.jpg',
  './assets/projects/coffee-06.jpg',
  './assets/projects/coffee-07.jpg',
  './assets/projects/coffee-08.jpg',
  './assets/projects/coffee-09.jpg',
]

const kettleCaseImages = [
  './assets/projects/kettle-01.jpg',
  './assets/projects/kettle-02.jpg',
  './assets/projects/kettle-03.jpg',
  './assets/projects/kettle-04.jpg',
  './assets/projects/kettle-05.jpg',
  './assets/projects/kettle-06.jpg',
  './assets/projects/kettle-07.jpg',
  './assets/projects/kettle-08.jpg',
  './assets/projects/kettle-09.jpg',
]

const steamerCaseImages = [
  './assets/projects/steamer-01.jpg',
  './assets/projects/steamer-02.jpg',
  './assets/projects/steamer-03.jpg',
  './assets/projects/steamer-04.jpg',
  './assets/projects/steamer-05.jpg',
  './assets/projects/steamer-06.jpg',
  './assets/projects/steamer-07.jpg',
  './assets/projects/steamer-08.jpg',
  './assets/projects/steamer-09.jpg',
]

const mirrorCaseImages = [
  './assets/projects/mirror-01.jpg',
  './assets/projects/mirror-02.jpg',
  './assets/projects/mirror-03.jpg',
  './assets/projects/mirror-04.jpg',
  './assets/projects/mirror-05.jpg',
  './assets/projects/mirror-06.jpg',
  './assets/projects/mirror-07.jpg',
  './assets/projects/mirror-08.jpg',
  './assets/projects/mirror-09.jpg',
]

const lumoCaseImages = [
  './assets/projects/lumo-priority-0176.jpg',
  './assets/projects/lumo-03.jpg',
  './assets/projects/lumo-04.jpg',
  './assets/projects/lumo-05.jpg',
  './assets/projects/lumo-06.jpg',
  './assets/projects/lumo-priority-13308.jpg',
  './assets/projects/lumo-07.jpg',
  './assets/projects/lumo-08.jpg',
  './assets/projects/lumo-09.jpg',
  './assets/projects/lumo-10.jpg',
]

const stewCaseImages = [
  './assets/projects/stew-01.jpg',
  './assets/projects/stew-02.jpg',
  './assets/projects/stew-03.jpg',
  './assets/projects/stew-04.jpg',
  './assets/projects/stew-05.jpg',
  './assets/projects/stew-06.jpg',
  './assets/projects/stew-07.jpg',
  './assets/projects/stew-08.jpg',
  './assets/projects/stew-09.jpg',
  './assets/projects/stew-10.jpg',
]

const gemilaiCaseImages = [
  './assets/projects/gemilai-01.png',
  './assets/projects/gemilai-02.png',
  './assets/projects/gemilai-03.png',
  './assets/projects/gemilai-04.png',
  './assets/projects/gemilai-05.png',
  './assets/projects/gemilai-06.jpg',
  './assets/projects/gemilai-07.jpg',
  './assets/projects/gemilai-08.jpg',
  './assets/projects/gemilai-09.jpg',
  './assets/projects/gemilai-10.jpg',
]

const gemilai3124CaseImages = [
  './assets/projects/gemilai3124-01.jpg',
  './assets/projects/gemilai3124-02.jpg',
  './assets/projects/gemilai3124-03.jpg',
  './assets/projects/gemilai3124-04.jpg',
  './assets/projects/gemilai3124-05.jpg',
  './assets/projects/gemilai3124-06.jpg',
  './assets/projects/gemilai3124-07.jpg',
  './assets/projects/gemilai3124-08.jpg',
  './assets/projects/gemilai3124-09.jpg',
]

const juicerCaseImages = [
  './assets/projects/juicer-01.jpg',
  './assets/projects/juicer-02.jpg',
  './assets/projects/juicer-03.jpg',
  './assets/projects/juicer-04.jpg',
  './assets/projects/juicer-05.jpg',
  './assets/projects/juicer-06.jpg',
  './assets/projects/juicer-07.jpg',
  './assets/projects/juicer-08.jpg',
  './assets/projects/juicer-09.jpg',
  './assets/projects/juicer-10.jpg',
]

const portfolioCases = [
  {
    id: 'coffee',
    title: '佩罗奇咖啡机',
    english: 'Perrocco Coffee Machine',
    description: '咖啡机产品场景拍摄，围绕家庭咖啡角、人物使用和质感静物构建温暖的销售画面。',
    cover: './assets/projects/coffee-04.jpg',
    coverPosition: 'center 72%',
    sketch: './assets/projects/photo-case-cover.png',
    images: photoCaseImages,
  },
  {
    id: 'kettle',
    title: '康宁手冲壶',
    english: 'Corning Pour-over Kettle',
    description: '以早餐、手冲咖啡和轻生活场景为核心，呈现玻璃器皿的通透感与日常仪式感。',
    cover: './assets/projects/kettle-01.jpg',
    coverPosition: 'center 72%',
    sketch: './assets/projects/kettle-case-cover.png',
    images: kettleCaseImages,
    detailPage: './assets/projects/kettle-detail-page.png',
  },
  {
    id: 'steamer',
    title: '康宁电蒸锅',
    english: 'World Kitchen Electric Steamer',
    description: '围绕厨房、餐桌与食材细节展开，强调产品功能、烹饪氛围和家居场景的真实转化。',
    cover: './assets/projects/steamer-01.jpg',
    coverPosition: 'center 66%',
    sketch: './assets/projects/steamer-case-cover.png',
    images: steamerCaseImages,
    detailPage: './assets/projects/steamer-detail-page.png',
  },
  {
    id: 'mirror',
    title: '歌岚美妆镜',
    english: 'Gelan Beauty Mirror',
    description: '以梳妆台、卧室和人物护理场景表达产品的柔和光感与生活方式属性。',
    cover: './assets/projects/mirror-01.jpg',
    sketch: './assets/projects/mirror-case-cover.png',
    images: mirrorCaseImages,
  },
  {
    id: 'lumo',
    title: '露茉咖啡机',
    english: 'Lumo Coffee Machine',
    description: '以居家咖啡场景、暖色木质空间和人物交互为主，强调产品在日常生活里的轻松氛围。',
    cover: './assets/projects/lumo-01.jpg',
    sketch: './assets/projects/lumo-case-cover.png',
    images: lumoCaseImages,
    layout: 'feature-wide',
  },
  {
    id: 'stew',
    title: '康宁小鲜炖',
    english: 'Corning Fresh Stew Pot',
    description: '以轻食炖煮、花茶器皿和居家桌面为场景，呈现玻璃器皿的通透质感与温柔生活气息。',
    cover: './assets/projects/stew-01.jpg',
    coverPosition: 'center 62%',
    sketch: './assets/projects/stew-case-cover.png',
    images: stewCaseImages,
    detailPage: './assets/projects/stew-detail-page.png',
    layout: 'wide',
  },
  {
    id: 'gemilai',
    title: '格米莱咖啡机',
    english: 'Gemilai Coffee Machine',
    description: '围绕吧台、家庭咖啡角和品牌视觉资产展开，呈现咖啡机的专业感与生活方式场景。',
    cover: './assets/projects/gemilai-01.png',
    coverPosition: 'center 68%',
    sketch: './assets/projects/gemilai-case-cover.png',
    images: gemilaiCaseImages,
    layout: 'wide',
  },
  {
    id: 'gemilai3124',
    title: '格米莱 3124 咖啡机',
    english: 'Gemilai 3124 Coffee Machine',
    description: '以深色咖啡空间、吧台工作流和器械细节为主，突出商用咖啡机的专业质感与空间叙事。',
    cover: './assets/projects/gemilai3124-01.jpg',
    coverPosition: 'center 70%',
    sketch: './assets/projects/gemilai3124-case-cover.png',
    images: gemilai3124CaseImages,
    layout: 'wide',
  },
  {
    id: 'juicer',
    title: 'Bruno 原汁机',
    english: 'Bruno Slow Juicer',
    description: '围绕家庭厨房、亲子早餐和新鲜果蔬场景展开，呈现原汁机的健康感与明亮生活氛围。',
    cover: './assets/projects/juicer-01.jpg',
    sketch: './assets/projects/juicer-case-cover.png',
    images: juicerCaseImages,
    layout: 'wide',
  },
]

const videoCases = [
  {
    id: 'video-gemilai',
    title: '格米莱咖啡机',
    english: 'Gemilai Video Case',
    description: '围绕咖啡机质感、空间氛围和使用场景展开的视频案例，用动态镜头强化产品记忆点。',
    cover: './assets/projects/gemilai3124-01.jpg',
    video: './assets/videos/video-case-01-new.mp4',
    type: 'video',
  },
  {
    id: 'video-corning-cup',
    title: '康宁咖啡杯',
    english: 'Corning Coffee Cup Video',
    description: '以咖啡杯的透明质感、光影变化与生活方式画面为核心，呈现更轻盈的短片视觉。',
    cover: './assets/projects/kettle-01.jpg',
    video: './assets/videos/video-case-02-new.mp4',
    type: 'video',
  },
  {
    id: 'video-clara-steamer',
    title: 'Clara 电蒸锅',
    english: 'Clara Electric Steamer Video',
    description: '通过蒸汽、食材和厨房动线建立产品功能感，让电蒸锅的使用场景更直观。',
    cover: './assets/projects/steamer-01.jpg',
    video: './assets/videos/clara-steamer-video.mp4',
    type: 'video',
  },
]

const strengths = [
  {
    title: '文案策划',
    text: '专业文案先替产品找到卖点、场景和传播角度，帮爆款迈出第一步。',
  },
  {
    title: '电商摄影',
    text: '围绕氛围、质感、构图和转化，拍出有商业美感的电商视觉大作。',
  },
  {
    title: '三维渲染',
    text: '以高质量水准完成产品建模、场景预演与渲染表现，提升视觉想象力。',
  },
  {
    title: '电商设计',
    text: '从主图、详情页到整套页面视觉，为产品增加更高逼格的溢价权力。',
  },
  {
    title: '电商视频',
    text: '让广告不再像普通广告，把短视频拍得更有节奏、更有记忆点。',
  },
  {
    title: '摄影基地',
    text: '自有 2080m² 片场基地，场景设计、硬装定制、落地执行一站完成。',
  },
]

const members = [
  { name: 'Member 01', role: '比度全能王', type: 'image', src: './assets/member-1.jpg' },
  { name: 'Member 02', role: '三维渲染/后期设计', type: 'image', src: './assets/member-2.jpg' },
  { name: 'Member 03', role: '美术指导', type: 'video', src: './assets/member-3-video.mp4' },
  { name: 'Member 04', role: '比度打杂王', type: 'image', src: './assets/member-4.jpg' },
  { name: 'Member 05', role: '美术指导', type: 'video', src: './assets/member-5.mp4' },
  { name: 'Member 06', role: '摄像老师', type: 'image', src: './assets/member-6.jpg' },
]

function HeroVideo() {
  const videoRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const video = videoRef.current
    if (!canvas || !video || !canvas.captureStream) return undefined

    const context = canvas.getContext('2d')
    let frameId = 0

    canvas.width = 1920
    canvas.height = 1080

    const draw = (time) => {
      const t = time * 0.001
      const w = canvas.width
      const h = canvas.height

      context.fillStyle = '#0700c8'
      context.fillRect(0, 0, w, h)

      context.save()
      context.globalAlpha = 0.18
      context.fillStyle = '#000000'
      const slide = Math.sin(t * 0.42) * w * 0.05
      context.fillRect(w * 0.02 + slide, h * 0.2, w * 0.24, h * 0.62)
      context.fillRect(w * 0.56 - slide * 0.7, h * 0.16, w * 0.12, h * 0.72)
      context.fillRect(w * 0.78 + slide * 0.4, h * 0.36, w * 0.2, h * 0.4)
      context.restore()

      const glow = context.createRadialGradient(
        w * (0.55 + Math.sin(t * 0.34) * 0.22),
        h * (0.43 + Math.cos(t * 0.28) * 0.11),
        0,
        w * 0.62,
        h * 0.45,
        w * 0.56,
      )
      glow.addColorStop(0, 'rgba(255, 255, 255, 0.28)')
      glow.addColorStop(0.36, 'rgba(16, 74, 255, 0.18)')
      glow.addColorStop(1, 'rgba(7, 0, 200, 0)')
      context.fillStyle = glow
      context.fillRect(0, 0, w, h)

      context.save()
      context.globalAlpha = 0.14
      context.strokeStyle = '#ffffff'
      context.lineWidth = 2
      for (let x = -160; x < w + 160; x += 96) {
        const drift = Math.sin(t * 0.64 + x * 0.012) * 26
        context.beginPath()
        context.moveTo(x + drift, 0)
        context.lineTo(x - 260 + drift, h)
        context.stroke()
      }
      context.restore()

      context.save()
      context.translate(Math.sin(t * 0.54) * 74, Math.cos(t * 0.4) * 46)
      context.globalAlpha = 0.28
      context.fillStyle = 'rgba(0, 0, 0, 0.42)'
      context.fillRect(w * 0.64, h * 0.2, w * 0.12, h * 0.62)
      context.fillRect(w * 0.82, h * 0.38, w * 0.1, h * 0.34)
      context.restore()

      context.save()
      context.globalAlpha = 0.68
      context.fillStyle = 'rgba(255, 255, 255, 0.34)'
      const scanY = ((t * 150) % (h + 240)) - 120
      context.fillRect(0, scanY, w, 4)
      context.restore()

      frameId = requestAnimationFrame(draw)
    }

    video.srcObject = canvas.captureStream(30)
    video.play().catch(() => {})
    frameId = requestAnimationFrame(draw)

    return () => cancelAnimationFrame(frameId)
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="hero-video-canvas" aria-hidden="true" />
      <video ref={videoRef} className="hero-video" autoPlay muted loop playsInline />
    </>
  )
}

function ShowcaseVideo() {
  const videoRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const video = videoRef.current
    if (!canvas || !video || !canvas.captureStream) return undefined

    const context = canvas.getContext('2d')
    let frameId = 0

    canvas.width = 1920
    canvas.height = 1080

    const drawWord = (text, x, y, size, alpha, phase) => {
      context.save()
      context.translate(x, y)
      context.rotate(Math.sin(phase) * 0.015)
      context.globalAlpha = alpha
      context.font = `1000 ${size}px Arial Black, Impact, sans-serif`
      context.lineWidth = 3
      context.strokeStyle = '#ffffff'
      context.strokeText(text, 0, 0)
      context.restore()
    }

    const draw = (time) => {
      const t = time * 0.001
      const w = canvas.width
      const h = canvas.height

      context.fillStyle = '#030303'
      context.fillRect(0, 0, w, h)

      context.save()
      const flow = (t * 42) % 520
      drawWord('BeDU', -260 - flow, 410 + Math.sin(t * 0.2) * 18, 360, 0.22, t)
      drawWord('BeDU', 380 - flow * 0.65, 780 + Math.cos(t * 0.18) * 20, 420, 0.18, t + 1.4)
      drawWord('BeDU', 1060 - flow * 0.4, 520 + Math.sin(t * 0.16) * 22, 520, 0.2, t + 2.8)
      drawWord('BeDU', 1560 - flow, 970 + Math.cos(t * 0.15) * 18, 380, 0.14, t + 4.2)
      context.restore()

      const bandOffset = (t * 80) % 420
      context.save()
      context.fillStyle = '#0328ff'
      context.fillRect(120 - bandOffset, h * 0.34, w + 540, 78)
      context.fillRect(120 + bandOffset * 0.55, h * 0.665, w + 360, 78)
      context.restore()

      context.save()
      context.fillStyle = '#030303'
      context.font = '900 36px Arial, sans-serif'
      const repeatText = '[BeduVision] '
      for (let x = 170 - bandOffset; x < w + 240; x += 205) {
        context.fillText(repeatText, x, h * 0.34 + 51)
      }
      for (let x = 170 + bandOffset * 0.55; x < w + 240; x += 205) {
        context.fillText(repeatText, x, h * 0.665 + 51)
      }
      context.restore()

      frameId = requestAnimationFrame(draw)
    }

    video.srcObject = canvas.captureStream(30)
    video.play().catch(() => {})
    frameId = requestAnimationFrame(draw)

    return () => cancelAnimationFrame(frameId)
  }, [])

  return (
    <>
      <canvas ref={canvasRef} className="showcase-video-canvas" aria-hidden="true" />
      <video ref={videoRef} className="showcase-video" autoPlay muted loop playsInline />
    </>
  )
}

function Preloader({ onReady }) {
  const [isLeaving, setIsLeaving] = useState(false)
  const [isDone, setIsDone] = useState(false)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    let isMounted = true
    let pageLoaded = document.readyState === 'complete'
    let frameId = 0
    let currentProgress = 0
    const startTime = performance.now()

    const waitForWindowLoad = new Promise((resolve) => {
      if (document.readyState === 'complete') {
        pageLoaded = true
        resolve()
        return
      }
      window.addEventListener('load', () => {
        pageLoaded = true
        resolve()
      }, { once: true })
    })

    const waitForFonts = document.fonts?.ready ?? Promise.resolve()
    const waitForMinimumTime = new Promise((resolve) => {
      window.setTimeout(resolve, preloaderConfig.minVisibleTime)
    })

    const tickProgress = () => {
      if (!isMounted) return
      const elapsed = performance.now() - startTime
      const target = pageLoaded ? 100 : Math.min(92, 18 + elapsed / 36)
      currentProgress += (target - currentProgress) * (pageLoaded ? 0.16 : 0.045)
      const rounded = Math.min(100, Math.round(currentProgress))
      setProgress(rounded)
      if (rounded < 100 || !pageLoaded) {
        frameId = requestAnimationFrame(tickProgress)
      }
    }

    frameId = requestAnimationFrame(tickProgress)

    Promise.all([waitForWindowLoad, waitForFonts, waitForMinimumTime]).then(() => {
      if (!isMounted) return
      pageLoaded = true
      currentProgress = 100
      setProgress(100)
      setIsLeaving(true)
      onReady()
      window.setTimeout(() => {
        if (isMounted) setIsDone(true)
      }, preloaderConfig.fadeDuration)
    })

    return () => {
      isMounted = false
      cancelAnimationFrame(frameId)
    }
  }, [])

  if (isDone) return null

  const style = {
    '--loader-bg': preloaderConfig.background,
    '--loader-color': preloaderConfig.color,
    '--loader-accent': preloaderConfig.accent,
    '--loader-duration': `${preloaderConfig.fadeDuration}ms`,
  }

  return (
    <div className={`preloader ${isLeaving ? 'is-leaving' : ''}`} style={style} aria-live="polite" aria-label="页面加载中">
      <div className="preloader-card">
        <div className="preloader-mark">
          <img src="./assets/bedu-ink-white-logo.png" alt="比度制造" />
        </div>
        <p>{preloaderConfig.text}</p>
        <div className="loader-progress" aria-label={`加载进度 ${progress}%`}>
          <span style={{ width: `${progress}%` }} />
        </div>
        <strong>{progress}%</strong>
      </div>
    </div>
  )
}

function App() {
  const [isSiteReady, setIsSiteReady] = useState(false)
  const [activeCaseId, setActiveCaseId] = useState(null)
  const allCases = [...portfolioCases, ...videoCases]
  const activeCase = allCases.find((item) => item.id === activeCaseId)

  return (
    <>
    <Preloader onReady={() => setIsSiteReady(true)} />
    <main className={`site-shell ${isSiteReady ? 'is-loaded' : ''}`}>
      <section className="hero" id="top">
        <div className="motion-bg" aria-hidden="true">
          <HeroVideo />
        </div>

        <nav className="nav">
          <a className="brand" href="#top" aria-label="回到首页">
            <span>BeDU</span>
            <small>Vision</small>
          </a>
          <div className="nav-links">
            <a href="#profile">经历</a>
            <a href="#projects">项目</a>
            <a href="#strengths">优势</a>
            <a href="#contact">联系</a>
          </div>
          <a className="nav-contact" href="mailto:hello@bedu-visual.com">
            <Contact size={18} />
            Contact
          </a>
        </nav>

        <div className="hero-content">
          <div className="hero-topline">
            <p>名义上 Bedu 制造，<br />I'm still 玩紧视觉，冇变过</p>
            <p>Copyright@Bedu_Mfg&nbsp;&nbsp;All Rights Reserved</p>
          </div>
          <div className="hero-seal" aria-label="比度制造">
            <img src="./assets/bedu-ink-white-logo.png" alt="比度制造" />
          </div>
          <div className="hero-statement">
            <h1>
              There is a comparative vision
              <span>Can reflect the value.</span>
            </h1>
            <div className="hero-service-tags">
              <span>【电商视觉】<small>E-commerce vision</small></span>
              <span>【电商摄影】<small>E-commerce photography</small></span>
              <span>【电商视频】<small>E-commerce video</small></span>
              <span>【摄影基地】<small>Photographic base</small></span>
            </div>
          </div>
          <div className="hero-actions">
            <a className="primary-button" href="#projects">
              查看作品
              <ArrowUpRight size={20} />
            </a>
            <a className="secondary-button" href="#profile">
              了解经历
            </a>
          </div>
        </div>

        <div className="hero-footer">
          <span>Bedu_Mfg 4.0 | 2026</span>
        </div>
      </section>

      <section className="showcase-hero" id="vision">
        <div className="showcase-bg" aria-hidden="true">
          <ShowcaseVideo />
        </div>

        <div className="showcase-inner">
          <div className="showcase-topline">
            <p>这里有一种「比较的视觉」<br />能「体现价值」</p>
            <p>Copyright@BeduVision&nbsp;&nbsp;All Rights Reserved</p>
          </div>

          <div className="showcase-band band-one" aria-hidden="true">
            <span>[BeduVision]</span><span>[BeduVision]</span><span>[BeduVision]</span><span>[BeduVision]</span><span>[BeduVision]</span><span>[BeduVision]</span>
          </div>
          <h2>很“<span>哇塞</span>”的品牌营销视觉制造商</h2>
          <div className="showcase-band band-two" aria-hidden="true">
            <span>[BeduVision]</span><span>[BeduVision]</span><span>[BeduVision]</span><span>[BeduVision]</span><span>[BeduVision]</span><span>[BeduVision]</span>
          </div>

          <div className="showcase-footer">
            <span>BeduVision Version 4.0 | Dynamic Hero</span>
          </div>
        </div>
      </section>

      <section className="strengths section" id="strengths">
        <div className="section-inner">
          <div className="strength-heading">
            <p className="section-kicker">Capabilities</p>
            <h2>电商视觉营销相关<br />一条龙服务项目</h2>
          </div>
          <div className="strength-grid">
            {strengths.map((item, index) => (
              <article className="strength-card" key={item.title}>
                <span>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="studio-advantage">
            <div>
              <h3>比度制造</h3>
              <p>
                比度制造创立于 2020 年，坐标佛山市顺德区伦教街道，是一家集平面设计、产品摄影、视频制作、空间搭建于一体的专业视觉制造公司。
                我们以工业制造为载体，打通创意设计与落地执行全链路，以美学为切入点提升品牌形象及差异化。
              </p>
            </div>
            <div className="execution-flow">
              <span>场景设计</span>
              <i />
              <span>硬装定制</span>
              <i />
              <span>落地执行</span>
            </div>
          </div>
        </div>
      </section>

      <section className="brand-section" id="brands">
        <div className="brand-page-meta">
          <div>
            <h2>合作品牌</h2>
            <span>Cooperation Brand /</span>
          </div>
          <p>Copyright@Bedu_Mfg&nbsp;&nbsp;All Rights Reserved</p>
        </div>

        <div className="brand-statement">
          <h3>买卖当然需要先看好评率</h3>
          <p>自我吹捧并非真本事<br />合作商家说好才是真的好</p>
        </div>

        <div className="brand-logo-grid" aria-label="合作品牌列表">
          <span className="brand-logo philips">PHILIPS</span>
          <span className="brand-logo visions">VISIONS</span>
          <span className="brand-logo pedrocchi">PEDROCCHI</span>
          <span className="brand-logo daewoo">DAEWOO</span>
          <span className="brand-logo tenmoon"><b>Tenmoon</b><small>十裸月</small></span>
          <span className="brand-logo deerma">deerma<br /><small>德尔玛</small></span>
          <span className="brand-logo blaupunkt">BLAUPUNKT<br /><small>德国蓝宝</small></span>
          <span className="brand-logo clara">CLARA</span>
          <span className="brand-logo gemilai">Gemilai<br /><small>格米莱</small></span>
          <span className="brand-logo uringo">URINGO<br /><small>七彩叮当</small></span>
          <span className="brand-logo aplx">APLX INTL</span>
          <span className="brand-logo scholtes">scholtès</span>
          <span className="brand-logo starseeker">STARSEEKER</span>
          <span className="brand-logo lumos">LUMI°S BARI</span>
          <span className="brand-logo donlim">东菱 donlim</span>
        </div>

      </section>

      <section className="profile section" id="profile">
        <div className="section-inner profile-grid">
          <div className="portrait-card">
            <div className="portrait">
              <img src="./assets/profile-studio.png" alt="比度制造工作室环境" />
            </div>
            <div className="portrait-caption">
              <strong>产品平面摄影师 / AI 设计师 / 品牌设计师</strong>
              <span>比度浩XX</span>
            </div>
          </div>

          <div className="profile-copy">
            <p className="section-kicker">Profile</p>
            <h2>把摄影、设计和生意目标放在同一张工作台上。</h2>
            <p>
              我专注于产品视觉营销相关的一条龙服务，覆盖文案策划、电商摄影、三维渲染、电商设计、视频内容与摄影基地执行。
              自有 2080m² 摄影场地，可根据拍摄需求完成场景设计、硬装定制与落地执行。
            </p>
          </div>
        </div>
      </section>

      <section className="team-section" id="team">
        <div className="team-inner">
          <div className="team-heading">
            <div>
              <p className="section-kicker">Studio Members</p>
              <h2>工作室成员</h2>
            </div>
            <p>围绕产品、场景、AI 与品牌落地协同工作，让每一次视觉生产都有清晰分工。</p>
          </div>

          <div className="team-grid">
            {members.map((member, index) => (
              <article className="member-card" key={member.name}>
                <div className="member-avatar">
                  {member.type === 'video' ? (
                    <video src={member.src} autoPlay muted loop playsInline />
                  ) : (
                    <img src={member.src} alt={`${member.name} 头像`} />
                  )}
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="member-info">
                  <strong>{member.name}</strong>
                  <span>{member.role}</span>
                </div>
              </article>
            ))}
          </div>

          <div className="team-footer">
            <span>BeduVision Creative Unit</span>
          </div>
        </div>
      </section>

      <section className={`projects portfolio-hub ${activeCase ? 'is-detail' : ''}`} id="projects">
        <div className="portfolio-inner">
          <div className="portfolio-topline">
            <div>
              <span>Photography case /</span>
              <h2>拍摄案例</h2>
            </div>
            <p>Copyright@Bedu_Mfg&nbsp;&nbsp;All Rights Reserved</p>
          </div>

          {!activeCase && (
            <>
              <div className="portfolio-title">
                <h3>产品摄影<br />案例库</h3>
              </div>

              <div className="portfolio-card-grid">
                {portfolioCases.map((item, index) => (
                  <button className="portfolio-card" key={item.id} type="button" onClick={() => setActiveCaseId(item.id)}>
                    <img src={item.cover} alt={`${item.title}案例封面`} style={{ objectPosition: item.coverPosition || 'center' }} />
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <strong>{item.title}</strong>
                      <small>{item.english}</small>
                    </div>
                  </button>
                ))}
              </div>

              <div className="portfolio-title render-title">
                <h3>视频作品<br />案例库</h3>
              </div>

              <div className="portfolio-card-grid render-card-grid">
                {videoCases.map((item, index) => (
                  <button className="portfolio-card render-card" key={item.id} type="button" onClick={() => setActiveCaseId(item.id)}>
                    <video src={item.video} poster={item.cover} autoPlay muted loop playsInline preload="metadata" />
                    <span>{String(index + 1).padStart(2, '0')}</span>
                    <div>
                      <strong>{item.title}</strong>
                      <small>{item.english}</small>
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}

          {activeCase && (
            <div className="case-detail">
              <div className="case-detail-heading">
                <button type="button" onClick={() => setActiveCaseId(null)}>返回案例库</button>
                <div>
                  <span>{activeCase.english}</span>
                  <h3>{activeCase.title}</h3>
                  <p>{activeCase.description}</p>
                </div>
              </div>

              {activeCase.type === 'video' ? (
                <figure className="case-video-player">
                  <video src={activeCase.video} poster={activeCase.cover} controls playsInline />
                </figure>
              ) : (
                <div className={`case-layout ${activeCase.layout === 'wide' || activeCase.layout === 'feature-wide' ? 'case-layout-wide' : ''}`}>
                  <aside className="case-cover-card">
                    <img src={activeCase.sketch} alt={`${activeCase.title}案例封面`} />
                    <div>
                      <span>{activeCase.title}</span>
                      <strong>{activeCase.english}</strong>
                    </div>
                  </aside>

                  {activeCase.layout === 'wide' || activeCase.layout === 'feature-wide' ? (
                    <div className={`case-wide-gallery ${activeCase.layout === 'feature-wide' ? 'case-wide-gallery-feature' : ''}`}>
                      {activeCase.images.slice(0, activeCase.layout === 'feature-wide' ? 10 : 9).map((src, index) => (
                        <figure className={`case-wide-photo ${index === 0 ? 'is-hero' : ''}`} key={`${src}-${index}`}>
                          <img src={src} alt={`${activeCase.title}产品摄影 ${String(index + 1).padStart(2, '0')}`} />
                        </figure>
                      ))}
                    </div>
                  ) : (
                    <>
                      <figure className="case-main-photo">
                        <img src={activeCase.images[0]} alt={`${activeCase.title}产品摄影主图`} />
                      </figure>

                      <div className="case-photo-grid">
                        {activeCase.images.slice(1).map((src, index) => (
                          <figure className="case-photo" key={src}>
                            <img src={src} alt={`${activeCase.title}产品摄影 ${String(index + 2).padStart(2, '0')}`} />
                          </figure>
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}

              {activeCase.detailPage && (
                <figure className="case-detail-page">
                  <img src={activeCase.detailPage} alt={`${activeCase.title}详情页案例`} />
                </figure>
              )}
            </div>
          )}

          <div className="case-footer">
            <span>Bedu_Mfg 4.0 | 2026</span>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-bg" aria-hidden="true" />
        <div className="contact-inner">
          <p className="section-kicker">Contact</p>
          <h2>有产品要被看见，先聊聊画面该怎么长出来。</h2>
          <div className="contact-actions">
            <a className="primary-button dark" href="mailto:hello@bedu-visual.com">
              <Mail size={20} />
              发起合作
            </a>
            <a className="secondary-button dark" href="tel:+8613800000000">
              <Phone size={19} />
              电话联系
            </a>
          </div>
          <div className="contact-strip">
            <span>WeChat ID：bedumfg</span>
            <span>广东省佛山市顺德区伦教街道世龙大道新塘段西路9号3楼301室</span>
          </div>
        </div>
      </section>
    </main>
    </>
  )
}

createRoot(document.getElementById('root')).render(<App />)
