 const rootSelector = '[data-js-input-mask]'

 class InputMask {
    constructor(rootElement) {
        this.rootElement = rootElement
        this.init()
    }

    init() {
        const isLibReady = typeof window.IMask !== 'undefined'//Данной записью мы проверяем, подключена ли библиотека к нашему html-файлу

        if (isLibReady) {
            window.IMask(this.rootElement,{
                mask: this.rootElement.dataset.jsInputMask
            })
        } else {
          console.error('Библиотека "IMask" не подключена!')
        }
//Если не подключена, то в консоль выйдет ошибка с кастомной записью, если все ок - выполнится код(заполнение поля будет в соответствии с маской из js-атрибута тега input)
    }
 }

 class InputMaskCollection {
     constructor() {
         this.init()
     }

     init() {
         document.querySelectorAll(rootSelector).forEach((element)=> {
             new InputMask(element)
         })
     }
 }




 export default InputMaskCollection