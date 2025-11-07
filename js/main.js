let counter = +prompt(
  "Please specify the number of entries to form the array :"
);
let dataArray = [];

for (let i = 0; i < counter; i++) {
  let data = prompt("Please enter the entries now :");
  dataArray.push(data);
}
let res = prompt("Enter the value to check if it exists in the array or not!");

let equal = false;

for (let [index, value] of dataArray.entries()) {
  if (value === res) {
    document.write(
      `<h1> ${res} exists in the array and is at index ${index}. </h1>`
    );
    equal = true;
    break;
  }
}
if (!equal) {
  document.write(`<h1 class="notFound"> ${res} is NOT in the array! </h1> `);
}
