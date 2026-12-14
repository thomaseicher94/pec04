console.log (`Iniciando JS`)

/* MENU */

const headerButton = document.querySelector(`.Header-hamburger`)
const headerOverlay = document.querySelector(`.Header-ulLeft`)

headerButton.addEventListener(`click` , (e)=>{
    headerOverlay.classList.toggle(`isVisible`)
    headerButton.classList.toggle(`isOpen`)

    const isOpen = headerButton.classList.contains(`isOpen`)
    headerButton.setAttribute(`aria-expanded`, isOpen)
})

/* CALCULAR PRECIO TOTAL */

const calcularTotal = () => {

    const productos = document.querySelectorAll(`.Product-article`)
    const totalEuros = document.querySelector(`.Product-euros`)

    let total = 0

    productos.forEach(producto => {
        const precio = parseFloat(
            producto.querySelector(`.Product-span`).textContent
        )
        const unidades = parseInt(
            producto.querySelector(`.Unidades`).textContent.replace(/[()]/g, ``)
        )
        total += precio * unidades
    })

    totalEuros.textContent = total.toLocaleString(`es-ES`) + ` €`
}

calcularTotal()

/* FORMULARIO */

const formulario = document.querySelector (`#requestForm`)

formulario.addEventListener (`submit` , (e) =>{

    e.preventDefault ()

    const nombre = document.querySelector (`#name`).value
    const correo = document.querySelector (`#email`).value
    const telefono = document.querySelector (`#telephone`).value
    const mensaje = document.querySelector (`#message`).value
    const importe = document.querySelector (`.Product-euros`).textContent

    console.log(nombre)
    console.log(correo)
    console.log(telefono)
    console.log(mensaje)
    console.log (importe)

    alert(`Gracias, ${nombre}. Tu solicitud está preparada.`)

    formulario.reset()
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

