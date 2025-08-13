const fetchData = async ()=>{
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
   
    console.log(response);
    console.log(response.json());
    
    
};
fetchData();
