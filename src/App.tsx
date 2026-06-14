import { useState, type ChangeEvent } from "react"
import { v4 as uuidv4 } from "uuid";
interface Clientinfo {
  id:string;
  name:string;
  country:string;

}

const App = () => {
  const [client,setClient] =useState<Clientinfo[]>([])
  const [buttonstate,setbuttonstate]=useState('add')
  const [clientInfo,setClientinfo] = useState<Clientinfo>({
    id:uuidv4(),
    name:"",
    country:""
  })
  const handlechange = (event:ChangeEvent<HTMLInputElement>)=>{
    const {name,value} =event.target
    setClientinfo((currinfo)=>({
    ...currinfo,
  [name]:value,
  }))
}
const handleAdd =()=>{
  setClient((currinfo)=>[...currinfo,clientInfo])
  setClientinfo({
    id:uuidv4(),
    name:"",
    country:""
  })
}
const handledelete = (id: string): void=>{
  setClient((curruser)=>
    curruser.filter((client)=>
      client.id !== id)
    )
  }
  const handlediting = (client: Clientinfo)=>{
    setClientinfo(client)
    setbuttonstate('edit')
  }
  const cancelediting=()=>{
    setClientinfo({
    id:uuidv4(),
    name:"",
    country:""
    })
     setbuttonstate('add')
  }

  const updateuser = ()=>{
    setClient((preclient)=>
     preclient.map((client)=>
        client.id === clientInfo.id ? clientInfo
    :client
)
    )
    cancelediting()
  }
 
return (
      <div>
      <div className="p-4 bg-gray-600" >
      <label>Name</label>
      <input type='text' 
      placeholder='enter your name' 
      className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
      name="name" value={clientInfo.name} onChange={handlechange}/>
      <label >Country</label>
      <input type='text' placeholder='enter your country'
      name="country" value={clientInfo.country} onChange={handlechange}
      className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"/>
    
    {buttonstate === 'add'? (<button onClick={handleAdd}>ADD</button>) :(
      <div>
        <button onClick={updateuser}>update</button>
        <button onClick={cancelediting}>cancel</button>
      </div>
    )}
    </div>
    <div>
    <table className="border-collapse border border-gray-400 w-full">
  <thead>
    <tr>
      <th className="border p-2">Name</th>
      <th className="border p-2">Country</th>
    </tr>
  </thead>
  <tbody>
    {client.map((item) => (
      <tr key={item.id}>
        <td className="border p-4">{item.name}</td>
        <td className="border p-4">{item.country}</td>
        <td><button onClick={()=>handlediting(item)}>edit</button></td>
      <td>  
        <button onClick={()=>handledelete(item.id)}>
          delete</button>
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
