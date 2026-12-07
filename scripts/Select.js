import BaseComponent from './BaseComponent.js';
import MatchMedia from "./MatchMedia.js";

const rootSelector = '[data-js-select]'

class Select extends BaseComponent {
    selectors={
        root: rootSelector,
        originalControl: '[data-js-select-original-control]',
        button: '[data-js-select-button]',
        dropdown: '[data-js-select-dropdown]',
        option: '[data-js-select-option]',
    }

    stateClasses={
        isExpanded: 'is-expanded',
        isSelected: 'is-selected',
        isCurrent: 'is-current',
        isOnTheLeftSide: 'is-on-the-left-side',
        isOnTheRightSide: 'is-on-the-right-side',

    }

    stateAttributes={
        ariaExpanded: 'aria-expanded',
        ariaSelected: 'aria-selected',
        ariaActiveDescendant:'aria-activedescendant',
    }

    initialState={
        isExpanded: false,
        currentOptionIndex: null,
        selectedOptionElement: null,
    }

    constructor(rootElement) {
        super()
        this.rootElement = rootElement
        this.originalControlElement = this.rootElement.querySelector(this.selectors.originalControl)
        this.buttonElement = this.rootElement.querySelector(this.selectors.button)
        this.dropdownElement = this.rootElement.querySelector(this.selectors.dropdown)
        this.optionElements = this.dropdownElement.querySelectorAll(this.selectors.option)
        this.state = this.getProxyState({
                ...this.initialState,
                currentOptionIndex: this.originalControlElement.selectedIndex,
                selectedOptionElement: this.optionElements[this.originalControlElement.selectedIndex],
            })
        this.fixDropdownPosition()
        this.updateTabIndexes()
        this.bindEvents()
    }

    updateUI(){
        const {
            isExpanded,
            currentOptionIndex,
            selectedOptionElement
        } = this.state

        const newSelectedOptionValue = selectedOptionElement.textContent.trim()//достаем все варианты селектов(+7,+1..), с помощью trim() удаляем все пробелы = isExpanded ? selectedOptionElement : null

        const updateOriginalControl = () => {
            this.originalControlElement.value = newSelectedOptionValue
        }

        const updatebutton = () => {
            this.buttonElement.textContent = newSelectedOptionValue
            this.buttonElement.classList.toggle(this.stateClasses.isExpanded, isExpanded)
            this.buttonElement.setAttribute(this.stateAttributes.ariaExpanded, isExpanded)
            this.buttonElement.setAttribute(
                this.stateAttributes.ariaActiveDescendant,
                this.optionElements[currentOptionIndex].id
                )

        }

        const updateDropdown = () => {
            this.dropdownElement.classList.toggle(this.stateClasses.isExpanded, isExpanded)

        }

        const updateOptions = () => {
            this.optionElements.forEach((optionElement, index) => {
                const isCurrent = currentOptionIndex === index
                const isSelected = selectedOptionElement === optionElement

                optionElement.classList.toggle(this.stateClasses.isCurrent, isCurrent)
                optionElement.classList.toggle(this.stateClasses.isSelected, isSelected)
                optionElement.setAttribute(this.stateAttributes.ariaSelected, isSelected)
            })
        }

        updateOriginalControl()
        updatebutton()
        updateDropdown()
        updateOptions()

    }

    toggleExpandedState(){
        this.state.isExpanded = !this.state.isExpanded
    }

    expand(){
        this.state.isExpanded = true
    }

    collapse(){
        this.state.isExpanded = false
    }

    fixDropdownPosition(){
       const viewportWidth = document.documentElement.clientWidth
        const halfViewportX = viewportWidth / 2
        const{width, x}  = this.buttonElement.getBoundingClientRect()
        const buttonCenterX = x + width / 2
        const isButtonOnTheLeftViewportSide = buttonCenterX < halfViewportX

        this.dropdownElement.classList.toggle(
            this.stateClasses.isOnTheRightSide,
            !isButtonOnTheLeftViewportSide
        )

        this.dropdownElement.classList.toggle(
            this.stateClasses.isOnTheLeftSide,
            isButtonOnTheLeftViewportSide
        )


    }

    updateTabIndexes(isMobileDevice = MatchMedia.mobile.matches){

        this.originalControlElement.tabIndex = isMobileDevice ? 0 : -1
        this.buttonElement.tabIndex = isMobileDevice ? -1 : 0
        //Данной записью мы работаем с табиндексом
        // двух элементов(для десктопа и мобилки),
        // если значение ширины окна равно мобилке -
        // меняем таб индексы, скрывая десктопную версию
    }

    get isNeedToExpand() {
        const isButtonFocused = document.activeElement === this.buttonElement

        return (!this.state.isExpanded && isButtonFocused)
    }//геттер для раскрытия списка с помощью клавиатуры(таб)

    selectCurrentOption() {
        this.state.selectedOptionElement = this.optionElements[this.state.currentOptionIndex]
    }//функция для выбора элемента списка с помощью клавиатуры(таб)

    onButtonClick = () => {
        this.toggleExpandedState()
    }

    onClick = (event) => {
        const {target} = event

        const isButtonClick = target === this.buttonElement
        const isOutsideDropdownClick =
            target.closest(this.selectors.dropdown) !== this.dropdownElement

        if (!isButtonClick && isOutsideDropdownClick) {
            this.collapse()
            return
        }//Если клик был произведен не на кнопку селекта,
        // и вне дропдаун-меню с вариантами,
        // тогда isExpanded - false(свернут дропдаун)


        const isOptionClick = target.matches(this.selectors.option)

        if (isOptionClick) {
            this.state.selectedOptionElement = target
            this.state.currentOptionIndex  = [...this.optionElements]
                .findIndex((optionElement) => optionElement === target)
            this.collapse()
        }

}

    onArrowUpKeyDown = () => {
        if (this.isNeedToExpand) {
            this.expand()
            return
        }

        if(this.state.currentOptionIndex > 0){
            this.state.currentOptionIndex--//уменьшаем табиндекс на единицу, тем самым двигаемся по выпадающему списку далее
        }
    }

    onArrowDownKeyDown = (event) => {
        if (this.isNeedToExpand) {
            this.expand()
            return
        }

        if(this.state.currentOptionIndex < this.optionElements.length - 1) {
            this.state.currentOptionIndex++
        }
    }

    onSpaceKeyDown = (event) => {
        if (this.isNeedToExpand) {
            this.expand()
            return
        }

        this.selectCurrentOption()
        this.collapse()
    }

    onEnterKeyDown = (event) => {
        if (this.isNeedToExpand) {
            this.expand()
            return
        }

        this.selectCurrentOption()
        this.collapse()
    }

    onKeyDown =(event) => {
        const{code} = event

        const action = {
            ArrowUp: this.onArrowUpKeyDown,
            ArrowDown: this.onArrowDownKeyDown,
            Space: this.onSpaceKeyDown,
            Enter: this.onEnterKeyDown,
        }[code]

        if(action) {
            event.preventDefault()
            action()
        }

    }

    onMobileMatchMediaChange = (event) => {
        this.updateTabIndexes(event.matches)
    }

    onOriginalControlChange = () => {
        this.state.selectedOptionElement = this.optionElements[this.originalControlElement.selectedIndex]
    }


    bindEvents(){
        MatchMedia.mobile.addEventListener('change', this.onMobileMatchMediaChange)
        this.buttonElement.addEventListener('click', this.onButtonClick)
        document.addEventListener('click', this.onClick)
        this.rootElement.addEventListener('keydown', this.onKeyDown)
        this.originalControlElement.addEventListener('change', this.onOriginalControlChange)
    }
}

class SelectCollection{
    constructor() {
        this.init()
    }

    init() {
        document.querySelectorAll(rootSelector).forEach((element)=> {
            new Select(element)
        })
    }//Данную часть копируем из любого прописанного файла js,
    // меняем название элемента в последней строке в соответствии с классом из нового файла
}


export default SelectCollection