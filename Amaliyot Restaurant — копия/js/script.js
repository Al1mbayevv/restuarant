// document.activeElement("")











const tabs = document.querySelectorAll('.tabheader__item')
const tabContnts = document.querySelectorAll('.tab_content')
const tabParent = document.querySelector('.tabheader__items')

function tabsHeaden(){
    tabContnts.forEach((item)=>{
        item.style.display = 'none'
    })              
     
    tabs.forEach((item)=>{
        item.classList.remove('tabheader__item_active')
    })

}

tabsHeaden()

function showTabContent(i = 0){
    tabContnts[i].style.display = 'flex'
    tabs[i].classList.add('tabheader__item_active')
}   
showTabContent(1)

tabParent.addEventListener('click',(event)=>{
    const target = event.target
    if(target && target.classList.contains('tabheader__item')){
        tabs.forEach((item,i)=>{
            if(target == item){
                tabsHeaden()
                showTabContent(i)
            }
        })
    }
})


const modelOpen = document.querySelectorAll('.phone')
const modal = document.querySelector('.modal')

modelOpen.forEach(item=>{
    item.addEventListener('click',()=>{
        modal.classlist.add('show')
        modal.classlist.remove('hide')
        document.body.style.overflow = 'hidden'
    })
});
const modalClose = document.querySelector('.modal__close')
modalClose.addEventListener('click',()=>{
    modal.classlist.add('hide')
    modal.classlist.remove('show')
    document.body.style.overflow = ''
})
