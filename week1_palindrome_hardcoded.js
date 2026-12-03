let input="1234";
let rev="";
for(let i=input.length-1;i>=0;i--){
    rev=rev+input[i];
}   
console.log("Input string: " + input);
console.log("Reversed string: " + rev); 
if(input===rev){
    console.log("The number is a palindrome.");
}
else
{
    console.log("The number is not a palindrome.");
}