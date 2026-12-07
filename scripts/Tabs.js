import BaseComponent  from './BaseComponent.js';

const rootSelector = '[data-js-tabs]'


class Tabs extends BaseComponent {
    selectors = {
        root: rootSelector,
        button:'[data-js-tabs-button]',
        content:'[data-js-tabs-content]',
    }//Через extends указываем класс, от которого будем расширяться

    stateClasses = {
        isActive: 'is-active',
    }

    stateAttributes = {
        ariaSelected: 'aria-selected',
        tabIndex: 'tabindex',
    }

    constructor(rootElement) {
        super()//Данной строкой активируется функционал класса, от которого расширяемся
        this.rootElement = rootElement
        this.buttonElements = this.rootElement.querySelectorAll(this.selectors.button)/*таким образом найдем все кнопки переключения табов*/
        this.contentElements = this.rootElement.querySelectorAll(this.selectors.content)

        this.state = this.getProxyState({
                activeTabIndex: [...this.buttonElements]
                    .findIndex((buttonElement) => buttonElement.classList.contains(this.stateClasses.isActive))/*с помощью этой записи найдем кнопку с классом из-эктив*/
            })
        this.limitTabsIndex = this.buttonElements.length - 1/*данная запись поможет корректно управлять табами с клавиатуры(кнопками влево-вправо)*/
        this.bindEvents()
    }

    updateUI(){
        const {activeTabIndex} = this.state

        this.buttonElements.forEach((buttonElement, index) => {
            const isActive = index === activeTabIndex

            buttonElement.classList.toggle(this.stateClasses.isActive, isActive)
            buttonElement.setAttribute(this.stateAttributes.ariaSelected, isActive.toString())
            buttonElement.setAttribute(this.stateAttributes.tabIndex, isActive ? '0' : '-1')
        })

        this.contentElements.forEach((contentElement, index) => {
            const isActive = index === activeTabIndex

            contentElement.classList.toggle(this.stateClasses.isActive, isActive)

        })
    }

    activeTab(newTabIndex) {
        this.state.activeTabIndex = newTabIndex
        this.buttonElements[newTabIndex].focus()
    }


    previousTab = () =>{
        const newTabIndex = this.state.activeTabIndex === 0
        ? this.limitTabsIndex
            : this.state.activeTabIndex - 1

        this.activeTab(newTabIndex)
    }
    nextTab = () =>{
        const newTabIndex = this.state.activeTabIndex === this.limitTabsIndex
            ? 0
            : this.state.activeTabIndex + 1

        this.activeTab(newTabIndex)
    }
    firstTab = () =>{
        this.activeTab(0)
    }
    lastTab = () =>{
        this.activeTab(this.limitTabsIndex)
    }


    onButtonClick(buttonIndex) {/*данную переменную создаем после ее обьявления в созданной ниже переменной bindEvents*/
        this.state.activeTabIndex = buttonIndex
    }

    onKeyDown = (event) => {
        const{code, metaKey} = event

        const action = {
            ArrowLeft:this.previousTab,
            ArrowRight:this.nextTab,
            Home:this.firstTab,
            End:this.lastTab,
        }[code]

        const isMacHomeKey = metaKey && code ==='ArrowLeft'

        if (isMacHomeKey) {
            this.firstTab()
            return
        }

        const isMacEndKey = metaKey && code ==='ArrowRight'

        if (isMacEndKey) {
            this.lastTab()
            return
        }

        action?.()/*Записью ?. мы проверяем,
         если action - не undefined,
         мы вызываем соответсвующий метод.
          Делаем это чтобы при нажатии не
          тех клавиш наш код не сломался*/
    }

    bindEvents() {
        this.buttonElements.forEach((buttonElement,index) => {
                buttonElement.addEventListener('click', () => this.onButtonClick(index))
            })
        this.rootElement.addEventListener('keydown', this.onKeyDown)
        }
    }


class TabsCollection {
    constructor() {
        this.init()
    }


    init() {
        document.querySelectorAll(rootSelector).forEach((element)=> {
            new Tabs(element)
        })
    }

}

export default TabsCollection