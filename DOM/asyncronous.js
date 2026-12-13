// //async in js
// //it means the code runs in a particular sequence of instructions given in the program.
// //Each instructions waits for the previous instructions to complete its execution.

// console.log("one");
// console.log("two");
// console.log("three");

// setTimeout(() => {
//     console.log("hello diya")
// }, 2000
// );//timeout

// console.log("two")
// console.log("two") //doesnot gets effect by timeout


// //callbacks
// function sum(a, b) {
//     console.log(a + b);
// }
// function calculator(a, b, sumCallback) {
//     sumCallback(a, b);
// }
// calculator(1, 2, sum);

// //nesting
// let age = 19
// if (age >= 18) {
//     if (age >= 23) {
//         console.log("senior")
//     } else {
//         console.log("middle")
//     }
// } else {
//     console.log("child")
// }


// function getData(dataID) {
//     console.log("data", dataID);
// }

// function getData(dataID, getNextData) { //taking time to give data due to set-timeout.
//     setTimeout(() => {
//         console.log("data", dataID);
//         if (getNextData) {
//             getNextData();
//         }
//     }, 2000)
// }
// //callback hell
// getData(1, () => {
//     getData(2);
//     getData(3);
// });
// getData(2)
// getData(14)

//promises
//promise is for eventual of tasks. It is an object in javascript.
// It is a solution to call back hell.

let promise = new Promise((resolve, reject) => {
    console.log("I am a promise");
    resolve()
});




