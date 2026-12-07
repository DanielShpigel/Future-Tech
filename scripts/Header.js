class Header {
selectors = {/*здесь указываем нужные сss-селекторы в разметке,
 и в дальнейшем написании js-кода будем обращаться к ним(именам, а не селекторам)*/
    root: '[data-js-header]',
    overlay: '[data-js-header-overlay]',
    burgerButton: '[data-js-header-burger-button]',
}

stateClasses = {/*здесь указываем css-классы состояний элементов*/
    isActive:'is-active',
    isLock:'is-lock',
}
constructor() {/*данный метод будет
автоматически выполнять свой код при инициализации(упоминании) класса Header()*/
this.rootElement = document.querySelector(this.selectors.root)
    this.overlayElement = this.rootElement.querySelector(this.selectors.overlay)
    this.burgerButtonElement = this.rootElement.querySelector(this.selectors.burgerButton)
    this.bindEvents()/*добавляем еще один метод, и ниже создадим его содержимое*/

}

onBurgerButtonClick = () => {/*данный метод создаем после создания метода ниже bindEvents(),
 где мы ссылаемся на этот. формат - стрелочная запись*/
this.burgerButtonElement.classList.toggle(this.stateClasses.isActive)/*добавляем класс из css-файла, в html-разметке его нет*/
    this.overlayElement.classList.toggle(this.stateClasses.isActive)/*добавляем класс из css-файла, в html-разметке его нет*/
    document.documentElement.classList.toggle(this.stateClasses.isLock)/*данную строку добавляем ради разметки -
теперь когда мы активируем бургеркнопку остальная html-разметка замирает, не скроллится*/
}

bindEvents() {
    this.burgerButtonElement.addEventListener('click', this.onBurgerButtonClick)/*при клике на указанный
     элемент будет выполняться метод выше - onBurgerButtonClick*/
}
}


export default Header/*по умолчанию прописываем в конце файла*/