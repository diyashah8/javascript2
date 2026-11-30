const mainHeading = document.querySelector('#intro')
const list1 = document.querySelector('.fruit')

// Manipulating the Dom
//STYLE MANIPULATION 
mainHeading.style.color = 'red'
mainHeading.style.backgroundColor = 'blue'
mainHeading.style.textDecoration = 'underline'

list1.style.color = 'orange'

//text Manipulation

console.log(mainHeading.textContent)
//hidden text are also visible and it is faster
console.log(mainHeading.innerText)
//hidden text are not visible and it is slower

mainHeading.innerText = "Hello Master JavaScript (Es6+)"

// // Adding, removing, toggling class to the elements or node
// mainHeading.classList.add('hide')
// mainHeading.classList.remove('hide')
// mainHeading.classList.replace('hide', 'transform')

//creating element using DOM
const anotherHeading = document.createElement('h2')
anotherHeading.textContent = "I was created via DOM manipulation"

//appending child
document.body.appendChild(anotherHeading)



const list = document.createElement('li')
list.textContent = "Mango"
list.classList.add('fruit')
document.querySelector('ul').appendChild(list)