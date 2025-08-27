import axios from 'axios'
import React, { useEffect, useState } from 'react'
import "./User.scss"

const User = () => {
    const [data, setData] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    
    useEffect(()=>{
        setLoading(true)
        axios   
            .get("https://jsonbek.uz/api/users?style=comedy")
            .then(res => setData(res.data))
            .catch(err => setError(err))
            .finally(()=> setLoading(false))
    }, [])

    console.log();
    
  return (
    <div className="container">
      <h2 id='Users' >Users</h2>
      {error && <div style={{color:"red"}}>{error?.message}</div>}
      {loading && <div>Loading...</div>}
      <div className="container wrapper">
        {
            data?.map((item) => (
                <div className="usercard" key={item.id}>
                    <h1>{item.name}</h1>
                    <p>{item.bio}</p>
                    <h2>Tel:{item.phone}</h2>
                    <span>{item.city}</span>
                </div>

            ))
        }
      </div>
    </div>
  );
}

export default User