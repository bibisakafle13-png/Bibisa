
// console.log("hello");
// console.error("0");
// console.warn("warning");
//  let age=30;
//  age=40;
//  console.log(age);
//  const country="nepal";
//  country=india;
//  console.log(country);
 

//  let user={
//     name:"ram",
//     age:30,
//  }
//  console.log(user.name, user.age);

//  let name="string";
//  let age=30;
//  let invalid=true;

//  console.log(typesof)
//  let marks=80;
//  if (marks>=80) {
//     console.log("A")
//  } 
//  else if(marks>=60) {
//  console.log("B")
//  }
// else{
//     console.log("C")
// }
// let fname="bisa";
// let lname="kafle";
//  let user={
//     name:"lija";
//  }
 
// console.log(fname+""+lname);
// console.log(1);
// console.log(2);
// console.log(3);
// console.log(4);
// console.log(5);
// console.log(6);
// console.log(7);
// console.log(8);
// console.log(9);
// console.log(10);

// let i=5;

// for (let i = 1; i <=5; i++) {
// console.log(1)
// }

// const fruits =["mango","apple","plum"];
//     fruits.shift ();
//      console.log(fruits);

// const number1=[1,2,3];
// const number2=[...number1,4,5,6];
// console.log(number2);

// const user={
//     age:20,
//     name:"shyam",
// }
// const add={
//     ...user,
//     location:"Brt",
// }
// console.log(add)

//  let marks=[20,5,2,3];
//  let total=marks[0]+marks[1]+marks[2]+marks[3];
//  console.log(total);

//  let average=total/4;
//  console.log(average);
// if(average>40){
//     console.log("pass");
// } else {
//     console.log("fail");
// }

// function sum(a,b,c){
//     console.log(a+b);
// }
// sum(20, 30, 40);
 
// function avg(a,b,c){
//     console.log((a+b+c)/3);
// }
// avg(5,20,5);

// let mark=[20,20,20,20];
// const calculateTotal= (marks)=>{
//     for(i=o ; i<=marks; i++){
//         total=marks
//     }
//     return total;
// }
// const calculateAverage= (total,length)=>{
//     return total/length;
// }
// function getgrade(average){
//     if (average>=80){
//         return"A";
//     }
//     else if (average<=60){
//         return"B";
//     }
//     else{
//         return"F";
//    
// }


const form=document.getElementById("Form");

form.addEventListener("submit",function() {
    const username=document.getElementById("uername").value.trim();
    const email=document.getElementById("email").value.trim();
    const password=document.getElementById("password").value.trim();
    if (username === ""){
      message.innerText = "please enter name";
      message.style.color="red";
    }
    if(email ===""){
        message.innertext ="please enter email";
        message.style.color="red";
    }
    if(password===""){
        message.innertext="please enter password";
        message.style.color="red";
    }
) 
}

