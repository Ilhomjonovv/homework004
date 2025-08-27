import React, { useEffect, useState } from 'react'
import axios from "axios";
import "./Maqola.scss"


const Maqola = () => {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    
    useEffect(()=>{
        setLoading(true)
        console.log("tedt");
        axios
            .get("https://jsonbek.uz/api/posts?style=comedy")
            .then(res => setData(res.data))
            .catch(err => setError(err))
            .finally(()=> setLoading(false))
    }, [])

    console.log(data);
    
  return (
    <div className='container'>
      <h2 id='Maqolalar'>Maqolalar</h2>

      {error && <div style={{color:"red"}}>{error?.message}</div>}
      {loading && <div>Loading...</div>}
      <div className="container wrapper">
        {
            data?.map((item) => (
                <div className='maqolacard' key={item.id}>
                    <h1>{item.title}</h1>
                    <h3>{item.body}</h3>
                    <p>{item.author}</p>
                    <span>👍{item.likes}</span>
                </div>
            ))
        }
      </div>
    </div>
  );
}

export default Maqola