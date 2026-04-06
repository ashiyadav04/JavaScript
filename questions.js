//QUESTION 1 sum of two numbers
let a0 = 10;
let b = 20;

let sumi = a0 + b;
console.log("SUM OF TWO NUMBERS");
console.log("Sum =", sumi);
//question 2 area of circle
let radius=5;
let area=3.14*radius*radius;
console.log("Area of circle =", area);
//QUestion 3 palindrome number
let num=121;
let temp=num;
let rev=0;
while(temp>0)
    {
        let digit=temp%10;
        rev=rev*10+digit;
        temp=Math.floor(temp/10);
    } 
    if(num==rev)
    {
        console.log(num+" is a palindrome number");
    }
    else{
        console.log(num+" is not a palindrome number");
    }
//question 4 armstrong number
let numm=153;;
let tempp=numm;
let sum=0;
while(tempp>0)
    {
        let digit=tempp%10;
        sum=sum+digit*digit*digit;
        tempp=Math.floor(tempp/10);
    } 
    if(numm==sum)
    {
        console.log(numm+" is an armstrong number");
    }
    else{
        console.log(numm+" is not an armstrong number");
        rev=rev*10+digit;
        temp=Math.floor(temp/10);
    } 
   //question 5 factorial of number
   let a=5;
   let fact=1;
    for(let i=1;i<=a;i++){
        fact=fact*i;
    }
    console.log("Factorial of "+a+" is "+fact);
    //year leap year or not
    let year=2020;
    if((year%4==0&& year%100!=0)|| year%400==0)
{
    console.log(year+" is a leap year");
}else{
    console.log(year+" is not a leap year");
}
// fibbonacci series
let n=10;
let a1=0;
let a2=1;
console.log("Fibbonacci series:");
for(let i=1;i<=n;i++){
    console.log(a1);
    let next=a1+a2;
    a1=a2;
    a2=next;
}
//binary to decimal
let binary=1011;
let decimal=0;
let power=0;
while(binary>0)
{
    let digit=binary%10;
    decimal=decimal+digit*Math.pow(2,power);
    binary=Math.floor(binary/10);
    power++;
}
console.log("Decimal equivalent of binary is "+decimal);
//decimal to binary
let dec=11;
let bin="";
while(dec>0){
    let rem=dec%2;
    bin=rem+bin;
    dec=Math.floor(dec/2);
}
console.log("Binary equivalent of decimal is "+bin);