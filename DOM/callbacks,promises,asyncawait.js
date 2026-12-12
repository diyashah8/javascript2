//sync in js
//it means the code runs in a particular sequence of instructions given in the program. 
//Each instructions waits for the previous instructions to complete its execution.

// console.log("one");
// console.log("two");
// console.log("two");

// setTimeout(() => {
//     console.log("hello diya")
// }, 2000
// );//timeout

// console.log("two")
// console.log("two") //doesnot gets effect by timeout


//callbacks
function sum(a, b) {
    console.log(a + b);
}
function calculator(a, b, sumCallback) {
    sumCallback(a, b);
}
calculator(1, 2, sum);
