import { useState, type ChangeEvent } from "react"
import { v4 as uuidv4 } from "uuid";
interface Clientinfo {
  id:string;
  name:string;
  country:string;
  price:number;
  quantity:number

}

const App = () => {
  const [client,setClient] =useState<Clientinfo[]>([])
  const [buttonstate,setbuttonstate]=useState('add')
  const [clientInfo,setClientinfo] = useState<Clientinfo>({
    id:uuidv4(),
    name:"",
    country:"",
    price:0,
    quantity:0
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
    country:"",
    price:0,
    quantity:0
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
    country:"",
    price:0,
    quantity:0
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


      <div className="min-h-screen bg-gray-100 flex justify-center items-start p-8">
      <div className="w-full max-w-5xl">
      <div className="bg-white shadow-lg rounded-xl p-6 mb-8">
      <h1 className="text-2xl font-bold text-center mb-6 text-gray-700">Client Management</h1>
      <div className="grid md:grid-cols-2 gap-4">
      <div>
      <label className="block mb-2 font-medium text-gray-700"> Chocolate Name</label>
      <input type='text' 
      placeholder='Enter Chocolate Name' 
      className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
      name="name" value={clientInfo.name} onChange={handlechange}/>
      </div>
      <div>
      <label className="block mb-2 font-medium text-gray-700">Price</label>
      <input type='number' placeholder='Enter Price'
      name="price" value={clientInfo.price} onChange={handlechange}
      className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"/>
    </div>
    <div>
      <label className="block mb-2 font-medium text-gray-700">Quantity</label>
      <input type='number' placeholder='Enter Quantity'
      name="quantity" value={clientInfo.quantity} onChange={handlechange}
      className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"/>
    </div>
    <div>
      <label className="block mb-2 font-medium text-gray-700">Country Of Origin</label>
      <input type='text' placeholder='Enter Country Of Origin'
      name="country" value={clientInfo.country} onChange={handlechange}
      className="border border-gray-300 rounded-lg px-4 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-500"/>
    </div>
    </div>
    <div className="mt-6 flex gap-3">
    {buttonstate === 'add'? (
      <button onClick={handleAdd} 
      className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg transition">ADD</button>
      ) :(
      <>
        <button onClick={updateuser} 
        className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded-lg transition">update</button>
        <button onClick={cancelediting} 
        className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg transition">cancel</button>
      </>
    )}
    </div>
    </div>
    <div className="bg-white shadow-lg rounded-xl overflow-hidden">
    <table className=" w-full">
  <thead className="bg-gray-800 text-white">
    <tr>
      <th className="text-left p-4">Name</th>
      <th className="text-left p-4">price</th>
      <th className="text-left p-4">quantity</th>
      <th className="text-left p-4">Country</th>
    </tr>
  </thead>
  <tbody>
    {client.length>0?(
    client.map((item) => (
      <tr key={item.id} className="border-b hover:bg-gray-50 transition">
        <td className="p-4">{item.name}</td>
        <td className="p-4">{item.price}</td>
        <td className="p-4">{item.quantity}</td>
        <td className="p-4">{item.country}</td>
        <td className="p-4">
          <div className="flex justify-center gap-2">
          <button onClick={()=>handlediting(item)}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-1 rounded-md ">edit</button>
          
       
        <button onClick={()=>handledelete(item.id)} className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-md">
          delete</button>
        </div>
      </td>
      </tr>
    ))
    ):(
      <tr>
        <td colSpan={3} 
        className="text-center p-6 text-gray-500">
          No client Available
        </td>
 </tr> 
    )} 
  </tbody>
</table>
</div>
</div>  
</div>
  )

}
export default App
