import { useState,useEffect } from 'react';

function FetchData() {
   const [data, setData] = useState(null);  // State to hold fetched data
   // loading state
    // fetch %% promises 
const  fetchData = () => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=5")
    .then(response => {
        if (!response.ok) {
            throw new Error("Network response was not ok"); //sequence end
        }

        return response.json(); // useful for being handled as a state
    })
    .then(data => {
        console.log(data);
        setData(data); // Update state with fetched data
    })
    .catch(error => {
        console.error("Error fetching data:", error);
    });
};



useEffect(() => {
   fetchData()
}, [])


  return (
    <div>
      {/* <button onClick={fetchData}>Fetch Data</button> */}
       <div>
            {/* Display fetched data here */}
            
            <div>{data && data.map((item,index) => <p key={index}>{item.id}</p>)}</div>
       </div>
    </div>
  )
}

export default FetchData