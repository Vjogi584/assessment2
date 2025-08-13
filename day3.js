// function familyFunction(){
//     console.log("papa");
//     console.log("she takes a lot of time");
// }
// familyFunction();
// familyFunction();


// console.log(family);

// var family =function (){
//     console.log("papa");
//     console.log("mumma");
// };

// family ();
// family ();

// function sum() {
//     let a = 4;
//     let b=5;
//     console.log(a + b);
// }

// sum();

// function multiply(parameter1,parameter2,parameter3){
//       let a = parameter1;
//      let b = parameter2;
//      let c = parameter3
//      console.log("multiplication of a ,b&c is",a*b*c);
//  }
// multiply(2,3,5);

// let a = (p1,p2,p3) =>{
//     console.log("hello world",p1+p2+p3);

// };
// a(1,2,3);

// (function () {
//     console.log("IIFE");
// })();



// let a = [1,4,5,8,67];
// console.log(a);

// for(let i= 0;i<a.length;i++){
//      a[i] =a[i] * 3;
//     console.log(a[i]);
   
// }
// console.log(a);

// let b=a.map((el,ui) => {
// console.log(el,ui);
// });

// let b=a.map((el,ui) => {
// return el*ui;
// });

// console.log(a);
// console.log(b);

// let a=[1,2,3,4,5,6,7,8,9,10]
//     console.log(a);

//     for(let i=0;i<a.length;i++){
//         console.log( `2 * $ {a[i]}= `,a[i]);

//     }
//     console.log(a);

//     let b=a.map((el,ui) => {
//         console.log(`2 * ${el}=`,el*2);
//     });

//     console.log(a);

//   let table= (p1) =>{
//     for(let i=0;i<a.length;i++){
//        console.log(` $ {p1} * $ {a[i]}=`,a[i]*p1);
//     }

//   }
  
//   table(5);
// let aa=4;
//   if(aa==4){
//     console.log("value is same");
//   }
//   else if(a==40){
//     console.log("value is 40 ");
//   }
//   else if(a==90){
//     console.log("value is 90");
//   }
//   else{
//     console.log("value is not same");
//   }


//   let marks=70;
//     if (marks>=90){
//         console.log("bike");
//     }
//     else if(marks>=80){
//         console.log("party");
//     }else if(marks>=70){
//         console.log("game");
//     }
//     else{
//         console.log("nothing");
//     }

    // let num=20;
    // if(num%2==0){
    //     console.log("Even");
    // }
    // else{
    //     console.log("odd");
    // }
    //condition ? true value: false value
    // marks>70 ? console.log("true") :console.log("false");  
  //  marks > 70 ? table(3): table(5);


  //  let a=[1,2,3];
  //  let b=[1,2,3];
  //  console.log([]==[]);   //false
  //  console.log([]===[]);   //false
  //  console.log(a[0]==b[0]);   //true
  //  console.log(a[0]===b[0]);  //true

  

   let  a=[1,2,3,4,5,6,7,8,9,10];

  // let b=a.filter((el) =>{     
  //   return el % 2==0;
  // });
  // console.log(b);

  //   let b=a.filter((el) => el>=5) .map((el) =>el*5);
  //  console.log(b);

  // let b= a.filter((el)=> el>=5);
  // let c=b.map((el)=> el*5);
  // console.log(c);



  // let b=a.reduce ((acc,cur,index)=>{
  //   console.log(acc,cur,index);
  // 10})

//   let b=a.reduce ((acc,cur)=>{
//    return acc+cur;
//   },10);
// console.log(b);

// let acc=10;
// acc=acc+1;
// acc=acc+2;
// acc=acc+3;
// acc=acc+4;
// acc=acc+5;
// acc=acc+6;

// let evensum=a.filter((el)=>el%2==0).reduce((a,e)  => a+e);

// let oddsum= a.filter((el)=> el%2==1).reduce((a,e)=> a+e);

// console.log(evensum,oddsum);

const aa=[0,0,0,0,0,0,0,0,0,0];

// const se =aa.map((el,i)=>el+i+1).filter((el)=>el%2==0).reduce((a,e)=>a+e);
// console.log(se);

// const so=aa.map((el,i)=>el+i+1).filter((el)=>el%2==1).reduce((a,e)=>a+e);
// console.log(so);
// console.log(se,so);
// console.log(aa);
const se=aa.map((el)=>i+1).filter((el)=>el>5).filter((el)=>el%2==0).reduce((a,e)=>a+e);
console.log(se);






  




