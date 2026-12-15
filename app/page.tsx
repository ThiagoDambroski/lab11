import Link from "next/link";

function Home() {
  return (
    <div className="rounded border bg-white p-5">
      <h2 className="text-xl font-bold">Bem-vindo à DEISI Shop</h2>
      <p className="my-3">Explore os produtos e adicione os seus favoritos ao carrinho.</p>
      <Link className="text-blue-800 underline" href="/produtos">Ver produtos</Link>
    </div>
  )
}

export default Home
