const backdropLayers = [...document.querySelectorAll(".project-backdrop")]
const projectBands = [...document.querySelectorAll(".project-band")]
const projectBackgrounds =
{
  youtube:
  [
    "assets/images/youtube/back.webp",
    "assets/images/youtube/front.webp",
    "assets/images/youtube/random_01.webp"
  ],
  game:
  [
    "assets/images/iwbtf/back.webp",
    "assets/images/iwbtf/front.webp",
    "assets/images/iwbtf/random_01.webp",
    "assets/images/iwbtf/random_02.webp",
    "assets/images/iwbtf/random_03.webp",
    "assets/images/iwbtf/random_04.webp"
  ],
  design:
  [
    "assets/images/vfx/back.webp",
    "assets/images/vfx/front.webp",
    "assets/images/vfx/random_01.webp",
    "assets/images/vfx/random_02.webp",
    "assets/images/vfx/random_03.webp"
  ],
  nexus:
  [
    "assets/images/nexus/back.webp",
    "assets/images/nexus/front.webp",
    "assets/images/nexus/random_01.webp",
    "assets/images/nexus/random_02.webp"
  ]
}

const previousBackgroundIndex = {}
let activeBackdrop = null
let backdropRequest = 0

function setProjectBackdrop(section)
{
  const project = section.dataset.project
  const backgrounds = projectBackgrounds[project]

  if (!backgrounds?.length) return

  let index = Math.floor(Math.random() * backgrounds.length)

  if (backgrounds.length > 1 && index === previousBackgroundIndex[project])
  {
    index = (index + 1 + Math.floor(Math.random() * (backgrounds.length - 1))) % backgrounds.length
  }

  previousBackgroundIndex[project] = index
  const request = ++backdropRequest
  const nextBackdrop = activeBackdrop === backdropLayers[0] ? backdropLayers[1] : backdropLayers[0]
  nextBackdrop.onload = () =>
  {
    if (request !== backdropRequest) return
    requestAnimationFrame(() =>
    {
      nextBackdrop.style.opacity = "1"
      if (activeBackdrop) activeBackdrop.style.opacity = "0"
      activeBackdrop = nextBackdrop
    })
  }
  nextBackdrop.src = backgrounds[index]
}

function clearProjectBackdrop()
{
  backdropRequest++
  backdropLayers.forEach((layer) => { layer.style.opacity = "0" })
  activeBackdrop = null
}

projectBands.forEach((section) =>
{
  section.addEventListener("pointerenter", (event) =>
  {
    if (event.pointerType === "mouse") setProjectBackdrop(section)
  })
  section.addEventListener("pointerleave", clearProjectBackdrop)
  section.addEventListener("focusin", () => setProjectBackdrop(section))
  section.addEventListener("focusout", (event) =>
  {
    if (!section.contains(event.relatedTarget)) clearProjectBackdrop()
  })
})

document.querySelectorAll(".ui-action").forEach((link) =>
{
  link.addEventListener("pointerdown", () => link.classList.add("is-pressed"))
  link.addEventListener("pointerup", () => link.classList.remove("is-pressed"))
  link.addEventListener("pointerleave", () => link.classList.remove("is-pressed"))
  link.addEventListener("click", () =>
  {
    const label = link.querySelector(".ui-label")
    const original = label.innerHTML
    const originalAriaLabel = link.getAttribute("aria-label")

    label.textContent = "Opening…"
    link.setAttribute("aria-label", "Opening project link")
    link.classList.add("is-pressed")

    window.setTimeout(() =>
    {
      label.innerHTML = original
      link.setAttribute("aria-label", originalAriaLabel)
      link.classList.remove("is-pressed")
    }, 1200)
  })
})

