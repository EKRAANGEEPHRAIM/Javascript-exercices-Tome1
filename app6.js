async function name() {
const res = await fetch("https://jsonplaceholder.typicode.com/posts/1");
const data = await res.json();// convert into json
console.log(data);
}