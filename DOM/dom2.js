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

// removing element/node using dom
// list.remove()
// document.querySelector('ul').remove()

//leaf node vs child node

//handling events using DOM
//by attaching eventListener to the node
//Syntax:
//accessedElement.addEventListener('event-type', callbackFn)

mainHeading.addEventListener('click', () => {
    const text = mainHeading.textContent
    alert(text)
})

list1.addEventListener('click', () => {
    const text = list1.textContent
    alert(text)
})

// NodeList- it is an array like datatypes that stores node/ html elements in a sequential order. 
// It also has index starting from zero. 
// It has length property just like an Array. 
// It is different from array because it doesn't supports array method.

const lists = document.querySelectorAll('.fruit')
console.log(list)

const demoArr = [1, 2, 3, 'elke', 100]
//forEach method - it is a method that iterates 
// over the iterables like nodelist, array

lists.forEach(e => {
    e.addEventListener('click', () => {
        let data = e.textContent
        alert(data)
        let uppercaseData = data.toUpperCase()
        e.textContent = uppercaseData
    })
})

// Event- an event is an action that takes place in a webpages.
/*events like
Mouse event- click, mouseover, mouseout, mousedown
Keyboard events- keyup, keydown, keypress
Form events- submit, reset
Focus event- focus, blur,  
load event- load, 
change event 
scroll 
resize 
error */

// to handle events DOM has a method called .addEventListener which can be attached to 
// any DOM nods/elements to listen the event and provide some functionality based on  the event. 

//To handle event we can use "inline event handlers"  as well.
//These are basically written with html tags as an attribute.

/*mainHeading.addEventListener('mouseover', () => {
    let data = mainHeading.textContent
    alert(data)
})*/

let orginalText = mainHeading.textContent
mainHeading.addEventListener('mouseover', () => {
    let data = mainHeading.textContent
    let uppercaseData = data.toUpperCase()
    mainHeading.textContent = uppercaseData
})
// const lists = document.querySelectorAll('.fruit')
// console.log(lists) (no need to declare since it is already decleare above)
mainHeading.addEventListener('mouseout', () => {
    mainHeading.textContent = orginalText
})

lists.forEach(e => {
    e.addEventListener('click', () => {
        let data = e.textContent
        let uppercaseData = data.toUpperCase()
        e.textContent = uppercaseData
    })
})


