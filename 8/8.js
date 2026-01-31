sayHello();
function sayHello() {
  console.log("Hello");
}
sayHi();
var sayHi = function () {
  console.log("Hi");
};
//sayHi is not a function 
//reason: 
//sayHello() works because function declarations are hoisted, but sayHi() fails because only the variable is hoisted (as undefined), not the function.