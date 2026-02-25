
export default function Navbar(){
  return (
    <div className="flex justify-between items-center px-16 py-6">
      <h1 className="text-2xl font-bold">Positivus</h1>
      <div className="hidden md:flex gap-8 text-sm">
        <p>About us</p><p>Services</p><p>Use Cases</p><p>Pricing</p><p>Blog</p>
      </div>
      <button className="border px-5 py-2 rounded-xl">Request a quote</button>
    </div>
  )
}
