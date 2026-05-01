const fotoModal = document.getElementById('fotoModal')
  fotoModal.addEventListener('show.bs.modal', function (event) {
    const foto = event.relatedTarget
    const src = foto.getAttribute('data-src')
    const audio = foto.getAttribute('data-audio')

    document.getElementById('modalFoto').src = src

    //Memunculkan suara
const suara = new Audio(audio)
suara.play()
  })

  //cat-section
const sections = document.querySelectorAll('.cat-section')

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible')
    }
  })
}, { threshold: 0.1 })

sections.forEach(section => observer.observe(section))

//gelembung
const gambarBubble = [
  'assets/photos/sticker/scat1.png',
  'assets/photos/sticker/scat2.png',
  'assets/photos/sticker/scat3.png',
  'assets/photos/sticker/scat4.png',
  'assets/photos/sticker/scat5.png',
  'assets/photos/sticker/scat6.png',
]

function buatBubble() {
  const bubble = document.createElement('div')
  bubble.classList.add('bubble')

  const img = document.createElement('img')
  img.src = gambarBubble[Math.floor(Math.random() * gambarBubble.length)]
  bubble.appendChild(img)

  bubble.style.left = Math.random() * 100 + 'vw'
  const size = Math.random() * 70 + 80 + 'px'
  bubble.style.width = size
  bubble.style.height = size
  bubble.style.animationDuration = Math.random() * 6 + 6 + 's'
  bubble.style.animationDelay = Math.random() * 3 + 's'

  // ── Drag logic ──
  let isDragging = false
  let offsetX = 0, offsetY = 0

  function startDrag(e) {
    isDragging = true

    // Hentikan animasi float, freeze di posisi sekarang
    const rect = bubble.getBoundingClientRect()
    bubble.style.animation = 'none'
    bubble.style.position = 'fixed'
    bubble.style.left = rect.left + 'px'
    bubble.style.top = rect.top + 'px'
    bubble.style.bottom = 'auto'

    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const clientY = e.touches ? e.touches[0].clientY : e.clientY
    offsetX = clientX - rect.left
    offsetY = clientY - rect.top

    e.preventDefault()
  }

  function onDrag(e) {
    if (!isDragging) return
    const clientX = e.touches ? e.touches[0].clientX : e.clientX
    const clientY = e.touches ? e.touches[0].clientY : e.clientY
    bubble.style.left = (clientX - offsetX) + 'px'
    bubble.style.top  = (clientY - offsetY) + 'px'
  }

  function endDrag() {
    if (!isDragging) return
    isDragging = false

    // Lanjutkan animasi float dari posisi sekarang ke atas
    bubble.style.animation = 'floatUp 4s linear forwards'
    setTimeout(() => bubble.remove(), 4000)
  }

  // Mouse events
  bubble.addEventListener('mousedown', startDrag)
  document.addEventListener('mousemove', onDrag)
  document.addEventListener('mouseup', endDrag)

  // Touch events (HP)
  bubble.addEventListener('touchstart', startDrag, { passive: false })
  document.addEventListener('touchmove', onDrag, { passive: false })
  document.addEventListener('touchend', endDrag)

  document.body.appendChild(bubble)
  setTimeout(() => bubble.remove(), 12000)
}

// Lebih sering muncul: tiap 800ms
setInterval(buatBubble, 800)