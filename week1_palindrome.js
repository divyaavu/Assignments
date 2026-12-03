let input=prompt("Enter a number to check if it is a palindrome:");
console.log("Input string: " + input);
let reverse="";
for( let i=input.length-1;i>=0;i--){
    reverse= reverse+input[i];
}
console.log("Reversed string: " + reverse);
if(input===reverse){
    console.log("The string is a palindrome.");
}else{
    console.log("The string is not a palindrome.");
}