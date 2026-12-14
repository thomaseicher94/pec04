console.log (`Iniciando JS`)

const headerButton = document.querySelector(`.Header-hamburger`)
const headerOverlay = document.querySelector(`.Header-ulLeft`)

headerButton.addEventListener(`click` , (e)=>{
    headerOverlay.classList.toggle(`isVisible`)
    headerButton.classList.toggle(`isOpen`)

    const isOpen = headerButton.classList.contains(`isOpen`)
    headerButton.setAttribute(`aria-expanded`, isOpen)
})

/* FILTRO */

const filterButton = document.querySelector(`.ShopHeader-filterButton`)
const filterOverlay = document.querySelector(`.ShopHeader-filterUl`)
const filterOptions = document.querySelectorAll(`.ShopHeader-filterOption`)
const filterSpan = document.querySelector(`.ShopHeader-filterSpan`)
const products = document.querySelectorAll(`.Products-article`)

filterButton.addEventListener(`click` , (e)=>{
    filterOverlay.classList.toggle(`isVisible`)
    filterButton.classList.toggle(`isOpen`)

    const isOpen = filterButton.classList.contains(`isOpen`)
    filterButton.setAttribute(`aria-expanded`, isOpen)
})

filterOptions.forEach(option =>{
    option.addEventListener(`click` , (e)=>{
        const category = option.dataset.filter

        products.forEach(product =>{
            if (category === `all` || product.dataset.category === category) {
                product.classList.remove(`isHidden`)
            }
            else {
                product.classList.add(`isHidden`)
            }
        })

        filterSpan.textContent = `Filtro aplicado: ${option.textContent}`

        filterOverlay.classList.remove(`isVisible`)
        filterButton.classList.remove(`isOpen`)
        filterButton.setAttribute(`aria-expanded`, false)
    })
})

/* CAMBIO COLOR PRODUCTO */

products.forEach((productArticle) => {

    const productImages = productArticle.querySelectorAll(`.Products-img`)
    const productColors = productArticle.querySelectorAll(`.Products-color`)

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
