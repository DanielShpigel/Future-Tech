import pxToRem from "./utils/pxToRem.js";

const rootSelector = '[data-js-expandable-content]'

class ExpandableContent {
    selectors = {
        root: rootSelector,
        button: '[data-js-expandable-content-button]'
    }

    stateClasses ={
        isExpanded: 'is-expanded',
    }

    animationParams ={
        duration: 500,
        easing: 'ease',
    }/*Параметры анимации для метода animate*/

    constructor(rootElement) {
        this.rootElement = rootElement
        this.buttonElement = this.rootElement.querySelector(this.selectors.button)
        this.bindEvents()
    }

    expand(){
        const{offsetHeight, scrollHeight} = this.rootElement/*Деструтктурируем из корневого элемента значение текущей высоты, и высоты с учетом прокручиваемой части элемента*/

        this.rootElement.classList.add(this.stateClasses.isExpanded)
        this.rootElement.animate([
            {
                maxHeight: `${pxToRem(offsetHeight)}rem`,
            },/*Начальный ключевой кадр*/
            {
                maxHeight: `${pxToRem(scrollHeight)}rem`,
            },/*Конечный ключевой кадр*/
            ],
            this.animationParams )/*Принимает первым аргументом массив ключевых кадров, вторым параметры анимации*/
    }

    onButtonClick = () => {
        this.expand()
    }

    bindEvents() {
        this.buttonElement.addEventListener('click',this.onButtonClick)
    }

}

class ExpandableContentCollection {
    constructor() {
        this.init()
    }

    init() {
        document.querySelectorAll(rootSelector).forEach((element)=> {
            new ExpandableContent(element)
        })
    }
}


export default ExpandableContentCollection