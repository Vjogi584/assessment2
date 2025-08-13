// const fetchData =async()=>{
//     const response = await fetch("https://jsonplaceholder.typicode.com/posts");
//     if(response.ok==true){
//            console.log(response);
//            const data=await response.json();
//            console.log(data);
//     }
  
// };


// fetchData();
// console.log(fetchData);
// console.log("hello");

const fetchData = async ()=>{
    try {
        const response=await fetch("https://jsonplaceholder.typicodeee.com/users");
        console.log(response);
        
        if (response.ok==true){
            const data =await response.json();
            console.log(data);
        }
        else {
            throw new Error("something is wrong");
        }
    } catch (err) {
        console.log("error",err);
        
    }
};

fetchData();


