//object creation
let student = {
    namee:"ABC",
    branch:"cse",
    section:"cse15",
    rollno:2400320100299
}
console.log(student.namee);
console.log(student.branch);
console.log(student.section);
console.log(student.rollno);
let name = "ABC";
console.log(name.length);   // 3
console.log(name.toUpperCase()); // ABC
console.log(name.toLowerCase()); // abc
function sum(a,b)
{
    return a+b;
}
let result=sum(5,10);
console.log(result);//15
function greet(name)
{
    let mess="Hello "+name;
    return mess;
}
let a=greet("ASHI");
console.log(a); // Hello ASHI
//ARROW FUNCTION
let greet1=(name)=>{
    let mess="Hello "+name;
    return mess;
}
console.log(greet1("ASHI")); // Hello ASHI//
//2ND METHOD
const add=(a,b)=>a+b;
console.log(add(5,10)); // 15
//for clarity use normal function instead of arrow function when the function body is more than one line.
function evenorodd(num)
{
    if(num%2==0)
    {
        return "Even number";
    }
    else
    {
        return "Odd number";
    }
}
console.log(evenorodd(5)); // Odd number
console.log(evenorodd(10)); // Even number
function factorial(n)
{
    if(n==0 ||n==1)
    {
        return 1;
    }
    else{
        return n*factorial(n-1);
    }
}
console.log(factorial(5)); // 120
console.log(factorial(0)); // 1