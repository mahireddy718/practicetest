//a is hoisted and initialized as undefined, b is in the Temporal Dead Zone so console.log(b) causes the error, and c would be undefined due to function-scope hoisting of var
var a = 10;
let b = 20;
console.log(a);
console.log(b);

function test() {
  var c = 30;
  console.log(c);
}
test();
