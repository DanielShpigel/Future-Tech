class BaseComponent{
    constructor() {
        if(this.constructor === BaseComponent){
            throw new Error('Невозможно создать экземпляр абстрактного класса BaseComponent!')
        }//Данный конструктор сработает успешно при попытке создать экземпляр(new BaseComponent)
    }
    getProxyState(initialState) {
        return new Proxy(initialState, {
            get:(target, prop) => {
                return target[prop]
            },
            set:(target, prop, newValue) => {
                const oldValue = target[prop]

                target[prop] = newValue

                if (newValue !== oldValue) {
                    this.updateUI()
                }//C помощью данной проверки выясняем,
                // изменилось ли значение обьекта, и только в том случае обновляем Ui(уменьшаем нагрузку на браузер)

                return true
            },
        })
    }


    /**
     * Перерисовка UI в ответ на обновление состояния
     */
    updateUI(){
        throw new Error('Необходимо реализовать метод updateUI!')
    }//Если в новом файле, где мы используем данную абстрактный класс BaseComponent,
    // нет собственного метода updateUI - выдаст ошибку в консоль
}

export default BaseComponent