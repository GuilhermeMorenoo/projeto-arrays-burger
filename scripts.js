const list = document.querySelector('ul')
const buttonShowAll = document.querySelector('.show-all')
const buttonNewPrice = document.querySelector('.new-price')
const buttonTotalValue = document.querySelector('.total-value')
const buttonFilterVegan = document.querySelector('.show-vegan')

function showAll(productsArray) {
    let myLi = ""
    productsArray.forEach(product => {
        myLi += `
        <li>
          <img class="image-product" src=${product.src}>
          <p>${product.name}</p>
         <p class="item-price">${product.price.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}</p>
         </li>
     `
    })
    list.innerHTML = myLi
}

function newPrice() {
    const newPrices = menuOptions.map((product) => ({
        ...product,
        price: product.price * 0.90
    }))

    showAll(newPrices)
}

function totalValue() {
    const totalValues = menuOptions.reduce((acc, value) => acc + value.price, 0)
    list.innerHTML = `
        <li>
            <p>
                O valor total dos itens sem desconto é ${totalValues.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </p>
        </li>
        <li>
            <p>
                O valor total dos itens sem desconto é ${(totalValues * 0.90).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })}
            </p>
        </li>
    `
}

function showVegan () {
    const filterVegan = menuOptions.filter (product => product.vegan === true)
    showAll(filterVegan)
}



buttonShowAll.addEventListener('click', () => showAll(menuOptions))
buttonNewPrice.addEventListener('click', newPrice)
buttonTotalValue.addEventListener('click', totalValue)
buttonFilterVegan.addEventListener('click', showVegan)