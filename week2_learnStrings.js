

function findLength(inputString){
let stringArray=inputString.trim().split(" ");//trim() -.trim() removes leading and trailing spaces before splitting the string into words.
for(let i=stringArray.length-1;i>=0;i--)
{
    console.log("the last word is "+ stringArray[i]+" is of length "+ stringArray[i].length);
    break;
}
}
findLength("Hello World");
findLength("  fly me to the moon  ");

function isAnagram(firstString,secondString)
{
    if(firstString.length !== secondString.length)
    {
        console.log("The given strings are not Anagram")
    }
    else
    {
 let firstArray= firstString.toLowerCase().split("").sort().join();//the string is converted to lowercase and then splited into characters and sorted
 let secondArray= secondString.toLowerCase().split("").sort().join();

 if(firstArray===secondArray)
 {
    console.log("The given strings are Anagram")
 }
 else{
    console.log("The given strings are not Anagram")
 }
    }

}
isAnagram('silent','liSten');
isAnagram('Hello','World');