console.log (`Iniciando JS`)

const headerButton = document.querySelector(`.Header-hamburger`)
const headerOverlay = document.querySelector(`.Header-ulLeft`)

headerButton.addEventListener(`click` , (e)=>{
    headerOverlay.classList.toggle(`isVisible`)
    headerButton.classList.toggle(`isOpen`)

    const isOpen = headerButton.classList.contains(`isOpen`)
    headerButton.setAttribute(`aria-expanded`, isOpen)
})

/* SELECCIÓN COLOR PRODUCTO */

const colors = document.querySelectorAll(`.Color`)
const colorName = document.querySelector(`.ColorName`)

colors.forEach((_, i) => {

    colors[i].addEventListener(`click`, (e)=>{

        colors.forEach((_, j) => {
            colors[j].classList.remove(`isActive`)
        })

        colors[i].classList.add(`isActive`)
    })

    colors[i].addEventListener(`mouseover` , (e) => {
        colorName.textContent = colors[i].dataset.name
    })

    colors[i].addEventListener(`mouseout` , (e) => {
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

        productImages.forEach(( _ , j)=> {
            productImages[j].classList.remove(`isVisible`)
        })

        productImages[0].classList.add(`isVisible`)
    })
})

/* NEWSLETTER */

const newsletterForm = document.querySelector(`#newsletterForm`)

newsletterForm.addEventListener(`submit` , (e)=>{

    e.preventDefault ()

    const correo = document.querySelector(`#newsletterEmail`).value

     console.log(correo)

    alert (`Gracias por suscribirte a nuestra newsletter. Muy pronto recibirás nuestras novedades.`)

    newsletterForm.reset()
})

