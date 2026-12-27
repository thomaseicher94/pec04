console.log(`Iniciando JS`)

const headerButton = document.querySelector(`.Header-hamburger`)
const headerOverlay = document.querySelector(`.Header-ulLeft`)

headerButton.addEventListener(`click`, (e) => {
    headerOverlay.classList.toggle(`isVisible`)
    headerButton.classList.toggle(`isOpen`)

    const isOpen = headerButton.classList.contains(`isOpen`)
    headerButton.setAttribute(`aria-expanded`, isOpen)
})

/* CARROUSEL */

let foto = 0

const carrouselImg = document.querySelectorAll(`.Hero-carrouselImg`)
const carrouselWrapper = document.querySelector(`.Hero-carrouselWrapper`)

carrouselWrapper.style.width = `${100 * carrouselImg.length}%`
carrouselWrapper.style.gridTemplateColumns = `repeat(${carrouselImg.length}, 1fr)`

const carrouselNextHandler = (e) => {

    if (foto >= carrouselImg.length - 1) return

    foto++

    carrouselWrapper.style.transition = `translate .5s ease`
    carrouselWrapper.style.translate = `-${foto * (100 / carrouselImg.length)}%`
}

setInterval(carrouselNextHandler, 4000)

carrouselWrapper.addEventListener(`transitionend`, (e) => {

    if (e.propertyName !== `translate`) return

    if (foto === carrouselImg.length - 1) {
        foto = 0

        carrouselWrapper.style.transition = `none`
        carrouselWrapper.style.translate = `0%`
    }
})

/* NEWSLETTER */

const newsletterForm = document.querySelector(`#newsletterForm`)

newsletterForm.addEventListener(`submit`, (e) => {

    e.preventDefault()

    const correo = document.querySelector(`#newsletterEmail`).value

    console.log(correo)

    alert(`Gracias por suscribirte a nuestra newsletter. Muy pronto recibirás nuestras novedades.`)

    newsletterForm.reset()
})


