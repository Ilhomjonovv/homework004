import axios from 'axios'
import React, { useEffect, useState } from 'react'
import "./Maxsulot.scss"

const Maxsulot = () => {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    
    useEffect(()=>{
        setLoading(true)
        axios
            .get("https://jsonbek.uz/api/products?style=comedy")
            .then(res => setData(res.data))
            .catch(err => setError(err))
            .finally(()=> setLoading(false))
    }, [])

    console.log();
    
  return (
    <div className="container">
      <h2 id='Maxsulot'>Maxsulot</h2>
      {error && <div style={{color:"red"}}>{error?.message}</div>}
      {loading && <div>Loading...</div>}
      <div className="container wrapper">
        {
            data?.map((item) => (
                <div className="maxsulotcard" key={item.id}>
                    <img src={item.image} width={300} loading="lazy" alt="" />
                    <h2>{item.title}</h2>
                    <p> Malumot: {item.description}</p>
                    <h3>Skidkada:  {item.price}</h3>
                </div>
            ))
        }
      </div>
    </div>
  );
}

export default Maxsulot