console.log(`Iniciando JS`)

const headerButton = document.querySelector(`.Header-hamburger`)
const headerOverlay = document.querySelector(`.Header-ulLeft`)

headerButton.addEventListener(`click`, (e) => {
    headerOverlay.classList.toggle(`isVisible`)
    headerButton.classList.toggle(`isOpen`)

    const isOpen = headerButton.classList.contains(`isOpen`)
    headerButton.setAttribute(`aria-expanded`, isOpen)
})

/* SLIDER PRODUCTO */

const sliders = document.querySelectorAll(`.FeaturedSection-sliderWrapper`)

sliders.forEach((slider) => {

    let foto = 0

    const sliderButtonPrev = slider.querySelector(`.FeaturedSection-sliderButton--prev`)
    const sliderButtonNext = slider.querySelector(`.FeaturedSection-sliderButton--next`)
    const sliderImages = slider.querySelectorAll(`.FeaturedSection-sliderImg`)
    const sliderPoints = slider.querySelectorAll(`.FeaturedSection-sliderPoint`)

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

        if (foto >= sliderImages.length) {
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

/* SELECCIÓN COLOR PRODUCTO */

const colors = document.querySelectorAll(`.Color`)
const colorName = document.querySelector(`.ColorName`)

colors.forEach((_, i) => {

    colors[i].addEventListener(`click`, (e) => {

        colors.forEach((_, j) => {
            colors[j].classList.remove(`isActive`)
        })

        colors[i].classList.add(`isActive`)
        colorName.textContent = colors[i].dataset.name

        sliders.forEach((slider) => {

            slider.classList.remove(`isVisible`)

            if (slider.dataset.color === colors[i].dataset.color) {

                slider.classList.add(`isVisible`)
            }
        })
    })

    colors[i].addEventListener(`mouseover`, (e) => {
        colorName.textContent = colors[i].dataset.name
    })

    colors[i].addEventListener(`mouseout`, (e) => {
        const activeColor = document.querySelector(`.Color.isActive`)
        colorName.textContent = activeColor.dataset.name
    })
})

/* CAMBIO COLOR PRODUCTO */

const productArticles = document.querySelectorAll(`.Product-article`)

productArticles.forEach((productArticle) => {

    const productImages = productArticle.querySelectorAll(`.Product-img`)
    const productColors = productArticle.querySelectorAll(`.Product-color`)

    productColors.forEach((_, i) => {
        productColors[i].addEventListener(`mouseover`, (e) => {

            productImages.forEach((_, j) => {
                productImages[j].classList.remove(`isVisible`)
            })

            productImages[i].classList.add(`isVisible`)
        })
    })

    productArticle.addEventListener(`mouseout`, (e) => {

        productImages.forEach((_, j) => {
            productImages[j].classList.remove(`isVisible`)
        })

        productImages[0].classList.add(`isVisible`)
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

