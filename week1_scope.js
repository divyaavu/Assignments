//declaration
var a=10;
let b=20;
const c=30;

console.log("The value of a is " + a );
console.log("The value of b is " + b );
console.log("The value of c is " + c );

console.log("---------------------------------------------")

//Re-declaration
var a=40;
//var b=50;//Identifie b has already been decalred error is thrown
//const c=60;//identifier c has already been declared error is thrown

console.log("The value of a is " + a );// The value of a is updated with the new value
console.log("The value of b is " + b );
console.log("The value of c is " + c );


console.log("---------------------------------------------")

//Reassignment
b=50;
//c=60;//Assignment to constant variable error is thrown
console.log("The value of b is " + b );
console.log("The value of c is " + c );


console.log("---------------------------------------------")


//block scope

{
    var x=1;
    let y=2;
    const z=3;

}
console.log("the value of x is " + x);//X is accessible and the value is displayed as 1
//console.log("the value of y" + y);// y is not defined
//console.log("the value of z" + z);//z is not defined

//let, const are blocked scoped, stuck within block and cannot be accessed outside block

console.log("---------------------------------------------")

//scope using function

function testscope(){
    var d= 5;
    let e= 10;
    const f=15;
}

testscope();
//console.log("the value of d is " + d);//d is not defined error is thrown
//console.log("the value of e " + e);//e is not defined
//console.log("the value of f " + f);// f is not defined

//Var is function scoped , that is it is stuck within the function and cannot be accesed outside.Scope is limited to function.
// If called inside function value is displayed

console.log("---------------------------------------------")

//hoisting
console.log(age);// undefined is thrown
var age=30;

//console.log(mark1);//cannot access mark1 before initialization
//console.log(mark2);//cannot access mark2 before initialization
let mark1=100;
const mark2=200;