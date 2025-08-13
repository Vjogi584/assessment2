// const incButton=document.querySelector("button");
// // console.log(incButton);

// incButton.addEventListener("click", () => {
//     console.log("button clicked");
    
// });
// const btn=document.getElementsByTagName("button");
// const incBtn=btn[0];
// const decBtn=btn[1];
// const resBtn=btn[2];






// var obj={
//     id:1,
//     name:"name",
//     email:"example.com",

// };
// console.log(obj.email);
// console.log(obj.id);

var obj={
    id:240,
    email:"example.com",
    name:"hdnhdj",
     sub:"en",
     data:{
        address:"hsbb",
        adhar:5454,
    info :{
        contact:515422,
        gender:"female",
    },
     },

};
console.log( typeof(obj.name));
console.log(obj.email);
console.log(obj.id);
console.log(obj.sub);
console.log(obj.data.address);
console.log(obj.data.adhar);
console.log(obj.data.info);

JSON.stringify(obj);
console.log(obj.data.info);

let arr=[{id:1,name:"asd"},
    {id:2,name:"ajhk"},
    {id:3,name:"gtd"},
    {id:4,name:"lko"}];

console.log(arr);

arr.map((el)=>console.log(el));

arr.forEach((el)=>console.log(el));

const a=arr.map((el)=>console.log("square is ",el.id=el.id*el.id));
const aa=arr.forEach((el)=>console.log(el.id=el.id*el.id));

// arr.map((el)=>{
//     id:el.id,
//     name:el.name}
//  );
//  console.log(a);

 const b=[0,0,0,0,0,0,0,0,0,0];
//  {
//     id:index,
//     name:index+el,
//     as:id and name
//  }


 const c=b.map((el,index) =>{
    //let n=el+index;
    // let asd=index+n;
    return{
        id: index,
        name:index+el,
        as:index+index+el,
    };
 })
 .filter((el)=> el.id%2==0);
 console.log(c);
//i did 
const d=[1,2,3,4,5,6,7,8,9,10];
const vv=d.map((el)=>e{
    id:index;
}).filter((el)=>el%2==0).filter((el)=>el%2==1);
console.log(d);


