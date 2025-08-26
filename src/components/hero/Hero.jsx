import React, { useEffect, useState } from 'react'
import "./Hero.scss"

const Hero = () => {
  const JOBS = ["developer", "designer", "teacher", "docter"]
  const [fname, setfName] = useState("")
  const [lname, setlName] = useState("")
    const [age, setAge] = useState("")
    const [job, setJob] = useState("")
    const [data, setData] = useState(JSON.parse(localStorage.getItem("users")) ||[])

    useEffect(()=>{
        localStorage.setItem("users", JSON.stringify(data))
    }, [data])

    const handleSubmit = (event)=>{
        event.preventDefault()
        let pet = {
          fname,
          lname,
            age: Number(age),
            job,
            id: Date.now()
        }
        
        setData((prev) => [...prev, pet])
        setfName("")
        setlName("")
        setAge("")
        setJob("")
    }

    const handleDelete = (id) => {
        setData((prev) => prev.filter(i => i.id !== id))
    }

  return (
    <section className="hero">
        <form onSubmit={handleSubmit} action="" className="sidebar">
        <input value={fname} onChange={(event) => setfName(event.target.value)} required type="text" placeholder='fname'/>
            <input value={lname} onChange={(event) => setlName(event.target.value)} required type="text" placeholder='lname'/>
            <input value={age} onChange={(event) => setAge(event.target.value)} required type="number" placeholder='age'/>
            <select value={job} onChange={(event) => setJob(event.target.value)} required>
                <option value="">Select job</option>
                {JOBS.map((item, ind) => (
                <option key={ind} value={item}>
                {item}
              </option>
          ))}
        </select>
            <button>Submit</button>
        </form>
        <div className='users'>
        {
          data.length ?
                data?.map((item) => (
                    <div key={item.id} className="user-card">
                        <h3>{item.fname}</h3>
                        <h3>{item.lname}</h3>
                        <h3>{item.age}</h3>
                        <h3>{item.job}</h3>
                        <button onClick={()=> handleDelete(item.id)}>delete</button>
                    </div>
                ))
                :
                <div>empty</div>
            }
        </div>
    </section>
    
  )
}

export default Hero