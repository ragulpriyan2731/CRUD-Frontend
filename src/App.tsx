import { useState, type ChangeEvent } from "react"
interface Clientinfo {
  name:string,
  country:string

}

const App = () => {
  const [client,setclient] =useState<Clientinfo[]>([])
  const [clientinfo,setclientinfo] = useState<Clientinfo>({
    name:"",
    country:""
  })
  const handlechange = (event:ChangeEvent<HTMLInputElement>)=>{
    const {name,value} =event.target
    setclientinfo((currinfo)=>({
    ...currinfo,
  [name]:value,
  }))
}
const handleAdd =()=>{
  setclient((currinfo)=>[...currinfo,clientinfo])
  setclientinfo({
    name:"",
    country:""
  })
}


  return (
      <div>
      <div className="p-4 bg-gray-600 min-h-screen" >
      <label>Name</label>
      <input type='text' 
      placeholder='enter your name' 
      className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
      name="name" value={clientinfo.name} onChange={handlechange}/>
      <label >Country</label>
      <input type='text' placeholder='enter your country'
      name="country" value={clientinfo.country} onChange={handlechange}
      className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"/>
    
    <button onClick={handleAdd}>ADD</button>
    </div>
    <div>
    <table className="border-collapse border border-gray-400">
      <thead>
      <tr>
      <th>name</th>
      <th>country</th>
      </tr>
      </thead>
    <tbody>
      {client.map((client, index)=>(
        <tr key={index}>
      <td>
        {client.name}
      </td>
      <td>
        {client.country}
      </td>
    </tr>
      ))}
    </tbody>
 </table>
</div>
</div>
  
  )
}

export default App
