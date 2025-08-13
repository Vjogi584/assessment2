const fetchData = async()=>{
    const response=await fetch("https://jsonplaceholder.typicode.com/users");
    console.log(response);
      if(response.ok==true){
    const data = await response.json();
        console.log(data);
    }

};
fetchData();

