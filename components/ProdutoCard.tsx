import Image from "next/image";
import Link from "next/link";
import { Product } from "@/app/models/interfaces";
import { api } from "@/app/models/fetcher";

interface ProdutoProps {
    product: Product;
    buttonText: string;
    action: () => void;
}

function ProdutoCard({ product, buttonText, action }: ProdutoProps) {
    return (
        <article className="flex flex-col gap-2 rounded border bg-white p-4">
            <Image
                src={new URL(product.image, api).href}
                alt={product.title}
                width={160}
                height={160}
                unoptimized
                className="mx-auto h-32 w-full object-contain"
            />
            <h3 className="font-bold">{product.title}</h3>
            <p>{product.category}</p>
            <p>{Number(product.price).toFixed(2)} €</p>
            <Link className="text-blue-800 underline" href={`/produtos/${product.id}`}>Detalhes</Link>
            <button className="mt-auto" onClick={action}>{buttonText}</button>
        </article>
    )
}

export default ProdutoCard
