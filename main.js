console.log("hello world");

console.log("saba tsitaishvili");

let fruits = ["orange", "banana"];

let name = "sandro";
let age = 18;
let isStudent = true;

console.log("my name is", name);
console.log(`my age is ${age}`);
console.log(`is ${name} student? ${isStudent}`);

console.log(typeof name);
console.log(typeof age);
console.log(typeof isStudent);

let birthyear = 2000;

console.log(birthyear);
console.log(typeof birthyear);

birthyear = 1990;
birthyear = Boolean(birthyear);

console.log(birthyear);

console.log(typeof birthyear);

let x = 10;
let y = "20";
let ჯამი;

ჯამი = x + y;

console.log(ჯამი);

y = Number(y);

ჯამი = x + y;

console.log(ჯამი);

function მიმატება() {
  console.log(3 + 5);
}

მიმატება();

// function minus() {
//   console.log(5 - 3);
// }

// minus();

// let btn = document.querySelector(".btn");
// console.log(btn);

// btn.addEventListener("click", function () {
//   console.log("button got cliked");
// });

// let color = "red";

// let red = document.querySelector(".red");
// console.log(red);

// red.addEventListener("click", function () {
//   console.log(`hello i am ${color}`);
// });

let header = document.querySelector("h1");
let minus = document.querySelector(".minus");
let plus = document.querySelector(".plus");
let count = 0;

minus.addEventListener("click", function () {
  count = count - 1;
  header.textContent = count;
});

plus.addEventListener("click", function () {
  count = count + 1;
  header.textContent = count;
});
