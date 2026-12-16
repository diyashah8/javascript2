//Fetch API
// The fetch api provides an interface for fetching (sebding/receiving) resources.
//It uses request and response objects.The fetch() method is used to fetch a resource (data).

const URL = "https://jsonplaceholder.typicode.com/posts/1"
const factPara = document.querySelector('#facts');
let promise = fetch(URL);
console.log(promise);

const getFacts = async () => {
    console.log("getting data......");
    let response = await fetch(URL);
    console.log(response);
};

//Understanding terms
//AJAX is a asynchronous JS and XML
//JSON is a javascript object nation

//json() method:- returns a second promise that resolves with the result of
// parsing the response body text as JSON. (input is JSON, output is JS object)

const getFactss = async () => {
    console.log("getting data......");
    let response = await fetch(URL);
    console.log(response); //JSON format
    let data = await response.json();
    console.log(data[0]);
};

const getFact = async () => {
    console.log("getting data......");
    let response = await fetch(URL);
    console.log(response); //JSON format
    let data = await response.json();
    factPara.innerText = data.text;
};


// day2

