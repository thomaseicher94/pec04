console.log (`Iniciando JS`)

const headerButton = document.querySelector(`.Header-hamburger`)
const headerOverlay = document.querySelector(`.Header-ulLeft`)

headerButton.addEventListener(`click` , (e)=>{
    headerOverlay.classList.toggle(`isVisible`)
    headerButton.classList.toggle(`isOpen`)
})

