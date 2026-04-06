let array=[1,2,3,4,5];
for(let i=0;i<array.length;i++)
{
    console.log("Element at index "+i+" is "+array[i]);
}
let arr1=["ASHI","ASHISH","ASHISH","DHRUV","UJJWAL","AJAY"];
for(let i=0;i<arr1.length;i++)
{
    console.log("Element at index "+i+" is "+arr1[i]);
}
let arr = [1, 2, 3];

arr.push(4);     // Add at end
arr.push(5,6);  // Add multiple elements at end
console.log(arr); // [1, 2, 3, 4, 5, 6]
arr.pop();        // Remove last
arr.unshift(0);   // Add at beginning
console.log(arr);// [0, 1, 2, 3, 4, 5]
arr.unshift(-2,-1); // Add multiple elements at beginning
console.log(arr); // [-2, -1, 0, 1, 2, 3, 4, 5]
arr.shift();      // Remove first

console.log(arr.length); // length of array
let mix = [10, "ABC", true];
for(let i=0;i<mix.length;i++)
{
    console.log("Element at index "+i+" is "+mix[i]);
}
let students = ["Ashi", "Rahul", "Neha"];

let msg = `Total students are ${students.length}`;

console.log(msg);