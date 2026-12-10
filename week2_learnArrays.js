const nums=[2,4,5,2,1,2];// Array in which occurance to be found
const k=2;// Number whose occurance is to be found in the Array nums
//let count=0;//the counter to check the occurance of number in the Array

function occurance(){

for(let i=0;i<nums.length;i++)
{
if(nums[i]===k)
{
    count= count+1;
   
}
}
return count;
}
console.log(occurance());
