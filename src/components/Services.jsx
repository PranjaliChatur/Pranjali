
import { FaSearch, FaBullhorn } from "react-icons/fa"

export default function Services(){
  return (
    <div className="px-16 py-16">
      <h2 className="text-3xl font-semibold mb-10">Services</h2>

      <div className="grid md:grid-cols-2 gap-8">

        <div className="border rounded-3xl p-8 flex justify-between items-center hover:scale-105 transition shadow-lg">
          <div>
            <h3 className="text-xl font-semibold mb-4">Search engine optimization</h3>
            <p>Learn more →</p>
          </div>
          <FaSearch size={28}/>
        </div>

        <div className="bg-primary rounded-3xl p-8 flex justify-between items-center hover:scale-105 transition shadow-lg">
          <div>
            <h3 className="text-xl font-semibold mb-4">Pay-per-click advertising</h3>
            <p>Learn more →</p>
          </div>
          <FaBullhorn size={28}/>
        </div>

      </div>
    </div>
  )
}
