console.log (`Iniciando JS`)

const headerButton = document.querySelector(`.Header-hamburger`)
const headerOverlay = document.querySelector(`.Header-ulLeft`)

headerButton.addEventListener(`click` , (e)=>{
    headerOverlay.classList.toggle(`isVisible`)
    headerButton.classList.toggle(`isOpen`)

    const isOpen = headerButton.classList.contains(`isOpen`)
    headerButton.setAttribute(`aria-expanded`, isOpen)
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


