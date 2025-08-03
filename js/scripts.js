function BurgerOpen(){
  open_menu = document.querySelector('.open_menu')
  show_menu = document.querySelector('.menu')
  close_menu = document.querySelector('.close_menu')
  show_menu.style.display = 'flex'
  close_menu.style.display = 'block'
  open_menu.style.display = 'none'
}

function BurgerClose(){
  close_menu = document.querySelector('.close_menu')
  hide_menu = document.querySelector('.menu')
  open_menu = document.querySelector('.open_menu')
  open_menu.style.display = 'block'
  hide_menu.style.display = 'none'
  close_menu.style.display = 'none'
}