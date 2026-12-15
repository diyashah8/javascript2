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

// promises
// promise is for eventual of tasks.It is an object in javascript.
// It is a solution to call back hell.

let promise = new Promise((resolve, reject) => {
    console.log("I am a promise");
    resolve()
});

function getData(dataID, getNextData) {
    return new promises((resolve, reject) => {
        setTimeout(() => {
            console.log("data", dataID);
            resolve("success");
            if (getNextData) {
                getNextData();
            }
        }, 2000);
    });
}

const getPromise = () => {
    return new Promise((resolve, reject) => {
        console.log("I am a promise");
        resolve("success")
        reject("error");
    });
}



let promise5 = getPromise();
promise.then(() => {
    console.log("promise fullfilled");
})

let promise6 = getPromise();
promise.catch((err) => {
    console.log("rejected network error");
})

function asyncFunc() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("hello diya")
            resolve("success")
        }, 2000);
    });
}
console.log("fetching data1");
let p0 = asyncFunc();
p0.then((res) => {
    console.log(res);
})

console.log("fetching data1");
let p1 = asyncFunc();
p1.then((res) => {
    console.log("fetching data2");
    let p2 = asyncFunc();
    console.log(res);
})

//promise chain
function getData(dataID) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("hello diya")
            resolve("success")
        }, 2000);
    });
}
getData(1).then((res) => {
    console.log(res);
    getData(1).then((res) => {
        console.log(res);
    });
});

//Async-Await 
async function hello() {
    console.log("hello");
}


function api() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            console.log("weather data");
            resolve("200")
        }, 2000);
    });
}
async function getWeatherData() {
    await api();
}


async function getAllData() {

    await api(1);
    await api(2);
    await api(3);
};


