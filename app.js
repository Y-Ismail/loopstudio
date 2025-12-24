const menuicon = document.querySelector('#menuicon');
const menu = document.querySelector('nav ul');
const iconclose = document.querySelector('#iconclose')

menuicon.addEventListener('click',() => {
    menu.classList.add('active')
})

iconclose.addEventListener('click',()=> {
    menu.classList.remove('active')
})