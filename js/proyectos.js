console.log(`Iniciando JS`)

const headerButton = document.querySelector(`.Header-hamburger`)
const headerOverlay = document.querySelector(`.Header-ulLeft`)

headerButton.addEventListener(`click`, (e) => {
    headerOverlay.classList.toggle(`isVisible`)
    headerButton.classList.toggle(`isOpen`)

    const isOpen = headerButton.classList.contains(`isOpen`)
    headerButton.setAttribute(`aria-expanded`, isOpen)
})

/* SLIDER PROYECTOS */


const sliders = document.querySelectorAll(`.ProjectPresentation-sliderWrapper`)

sliders.forEach((slider) => {

    let foto = 0

    console.log(foto)

    const sliderButtonPrev = slider.querySelector(`.ProjectPresentation-sliderButton--prev`)
    const sliderButtonNext = slider.querySelector(`.ProjectPresentation-sliderButton--next`)
    const sliderImages = slider.querySelectorAll(`.ProjectPresentation-sliderImg`)
    const sliderPoints = slider.querySelectorAll(`.ProjectPresentation-sliderPoint`)

    const mostrarFoto = (e) => {
        sliderPoints.forEach((_, i) => {
            sliderImages[i].classList.remove(`isVisible`)
            sliderPoints[i].classList.remove(`isActive`)
        })
        sliderImages[foto].classList.add(`isVisible`)
        sliderPoints[foto].classList.add(`isActive`)
    }

    sliderButtonNext.addEventListener(`click`, (e) => {
        foto++

        if (foto > 3) {
            foto = 0
        }

        mostrarFoto()
    })

    sliderButtonPrev.addEventListener(`click`, (e) => {
        foto--

        if (foto < 0) {
            foto = 3
        }

        mostrarFoto()
    })

    sliderPoints.forEach((_, i) => {
        sliderPoints[i].addEventListener(`click`, (e) => {

            foto = i
            mostrarFoto()
        })
    })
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
