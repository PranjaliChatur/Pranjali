
import { useState } from "react"

export default function Process(){
  const [open,setOpen]=useState(1)

  const data=[
    {id:1,title:"01 Consultation",desc:"We understand your needs"},
    {id:2,title:"02 Strategy Development",desc:"Planning and execution"}
  ]

  return (
    <div className="px-16 py-16">
      <h2 className="text-3xl font-semibold mb-10">Our Working Process</h2>

      {data.map(item=>(
        <div key={item.id}
          onClick={()=>setOpen(item.id)}
          className={`p-8 rounded-3xl mb-4 cursor-pointer transition
          ${open===item.id?"bg-primary":"border"}`}
        >
          <h3 className="text-xl font-semibold">{item.title}</h3>
          {open===item.id && <p className="mt-2 text-sm">{item.desc}</p>}
        </div>
      ))}
    </div>
  )
}
