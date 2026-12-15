//Fetch API
// The fetch api provides an interface for fetching (sebding/receiving) resources.
//It uses request and response objects.ItThe fetch() method is used to fetch a resource (data).

const URL = "https://jsonplaceholder.typicode.com/posts/1"
let promise = fetch(URL);
console.log(promise);

const getFacts = async () => {
    console.log("getting data......");
    let response = await fetch(URL);
    console.log(response);
};

