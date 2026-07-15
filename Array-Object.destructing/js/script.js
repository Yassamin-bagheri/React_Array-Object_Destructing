// Goal = take an array or an object and convert it to
// smaller objects or smaller elemnts or smaller variables

// const alphabet = ["A", "B", "C", "D", "E", "F"];
// const numbers = ["1", "2", "3", "4", "5", "6"];

// const a = alphabet[0];
// const b = alphabet[1];
// we only want A and C and we want to skip B
// const [a, , c, ...rest] = alphabet;

// // concatinate two arrays using spread operator

// const newArray = [...alphabet, ...numbers]
// const twoArray = alphabet.concat(numbers)

// // console.log(a);
// // console.log(b);
// // console.log(c);
// // console.log(rest);

// console.log(newArray);
// console.log(twoArray); // output is exactly like the newArray

// function sumAndMultiply(a, b) {
//     return [a+b, a*b, a/b]
// }

// // const array = sumAndMultiply(2,3)

// // console.log(array) // output is an object

// // if we don't write a/b inside the function it returns the default value No division

// const [sum , multiply, division = 'No division'] = sumAndMultiply(2,3)

// console.log(sum);
// console.log(multiply);
// console.log(division);

// Object destructing

// const personOne = {
//   name: "Kayl",
//   age: 24,
//   address: {
//     city: "Somewhere",
//     state: "One of them",
//   },
// };

// const personTwo = {
//   name: "Sally",
//   age: 32,
//   favoriteFood: 'Pasta',
//   address: {
//     city: "Somewhere else",
//     state: "Another one of them",
//   },
// };

// const { name: firstName, age, favoriteFood = 'Rice' } = personTwo;

// console.log(firstName);
// console.log(age);
// console.log(favoriteFood);

// const { name: firstName, ...rest} = personTwo;

// console.log(firstName);
// console.log(rest);

// const { name: firstName, address: {city} } = personOne;

// console.log(firstName);
// console.log(city);

// const personOne = {
//   name: "Kayl",
//   age: 24,
//   address: {
//     city: "Somewhere",
//     state: "One of them",
//   },
// };

// const personTwo = {
//   age: 32,
//   favoriteFood: "Pasta",
// };

// // combine two objects

// const peronThree = { ...personOne, ...personTwo };

// console.log(peronThree);

const personOne = {
  name: "Kayl",
  age: 24,
  address: {
    city: "Somewhere",
    state: "One of them",
  },
};

function printUser({name , age, favoriteFood = 'Sushi'}) {
  console.log(`Name is ${name}. Age is ${age}. Food is ${favoriteFood}`);
}

printUser(personOne);
