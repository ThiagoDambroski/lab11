"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import useSWR from "swr";
import { Product } from "@/app/models/interfaces";
import { api, fetcher } from "@/app/models/fetcher";

function ProdutoPage() {
    const { id } = useParams<{ id: string }>();
    const { data, error, isLoading } = useSWR<Product[]>("/api/deisishop/products", fetcher);
    const product = data?.find(p => String(p.id) === id);

    if (isLoading) {
        return <p>A carregar produto...</p>;
    }

    if (error || !product) {
        return <div><p>Produto indisponível.</p><Link href="/produtos">Voltar</Link></div>;
    }

    return (
        <article className="space-y-3 rounded border bg-white p-5">
            <h2 className="text-xl font-bold">{product.title}</h2>
            <Image src={new URL(product.image, api).href} alt={product.title} width={220} height={220} unoptimized className="h-48 w-full object-contain" />
            <p>{product.description}</p>
            <p>Categoria: {product.category}</p>
            <p>Preço: {Number(product.price).toFixed(2)} €</p>
            {product.rating && <p>Avaliação: {product.rating.rate} ({product.rating.count})</p>}
            <Link className="text-blue-800 underline" href="/produtos">Voltar aos produtos</Link>
        </article>
    )
}

export default ProdutoPage
