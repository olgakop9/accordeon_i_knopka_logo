const btnNode = document.querySelector('.button');

function OnbtnClick() {
        if(btnNode.style.backgroundColor === 'red') {
                btnNode.style.backgroundColor ='';
        } else {
                btnNode.style.backgroundColor = 'red'
        }


}

btnNode.addEventListener('click', OnbtnClick)


const accNodes = document.querySelectorAll(".accordeon__question");

function onAccordeonQuestionClick(e) {
    // Находим родительский элемент аккордеона
    const accordeonItem = this.closest('.accordeon__item');
    // Переключаем класс (открыть/закрыть)
    accordeonItem.classList.toggle("accordeon__item--open");
}

for(let node of accNodes) {
    node.addEventListener('click', onAccordeonQuestionClick);
}
