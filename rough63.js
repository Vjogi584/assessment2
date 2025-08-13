const fetchData=async()=>{
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        console.log(response);
        if(response.ok==true){
            const data= await response.json();
            console.log(data);
            
        }else{
             throw new Error("something not right");
        }
        
    }catch (err){
       console.log("error",err);
       
    }
};
fetchData();