"use client";

import { useState, useEffect } from "react";
import useSWR from "swr";
import { Product } from "@/app/models/interfaces";
import { fetcher } from "@/app/models/fetcher";
import ProdutoCard from "@/components/ProdutoCard";

function Page() {
    const { data, error, isLoading } = useSWR<Product[]>("/api/deisishop/products", fetcher);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("all");
    const [order, setOrder] = useState("default");
    const [cart, setCart] = useState<Product[]>([]);
    const [student, setStudent] = useState(false);
    const [coupon, setCoupon] = useState("");
    const [name, setName] = useState("");
    const [message, setMessage] = useState("");
    const [buying, setBuying] = useState(false);

    useEffect(() => {
        const savedCart = localStorage.getItem("cart");
        if (savedCart) {
            try {
                setCart(JSON.parse(savedCart));
            } catch {
                setCart([]);
            }
        }
    }, []);

    const addProduct = (product: Product) => {
        const newCart = [...cart, product];
        setCart(newCart);
        localStorage.setItem("cart", JSON.stringify(newCart));
    }

    const removeProduct = (index: number) => {
        const newCart = [...cart];
        newCart.splice(index, 1);
        setCart(newCart);
        localStorage.setItem("cart", JSON.stringify(newCart));
    }

    const buy = async () => {
        setBuying(true);
        setMessage("");

        try {
            const response = await fetch("/api/deisishop/buy", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    products: cart.map(product => product.id),
                    name: name,
                    student: student,
                    coupon: coupon
                })
            });

            const result = await response.text();
            if (!response.ok) {
                throw new Error(result || "Erro ao comprar");
            }

            setMessage(result || "Compra realizada.");
            setCart([]);
            localStorage.setItem("cart", JSON.stringify([]));
        } catch (error) {
            setMessage(error instanceof Error ? error.message : "Erro ao comprar");
        } finally {
            setBuying(false);
        }
    }

    const products = data || [];
    const categories = [...new Set(products.map(product => product.category))];
    const filteredProducts = products.filter(product =>
        product.title.toLowerCase().includes(search.toLowerCase()) &&
        (category === "all" || product.category === category)
    );

    if (order === "asc") {
        filteredProducts.sort((a, b) => Number(a.price) - Number(b.price));
    }

    if (order === "desc") {
        filteredProducts.sort((a, b) => Number(b.price) - Number(a.price));
    }

    const total = cart.reduce((sum, product) => sum + Number(product.price), 0);

    return (
        <div className="space-y-5">
            <h2 className="text-xl font-bold">Produtos</h2>
            <div className="flex flex-wrap gap-3">
                <input aria-label="Pesquisar" placeholder="Pesquisar produto" value={search} onChange={e => setSearch(e.target.value)} />
                <select aria-label="Categoria" value={category} onChange={e => setCategory(e.target.value)}>
                    <option value="all">Todas as categorias</option>
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
                <select aria-label="Ordenação" value={order} onChange={e => setOrder(e.target.value)}>
                    <option value="default">Ordenar por preço</option>
                    <option value="asc">Preço crescente</option>
                    <option value="desc">Preço decrescente</option>
                </select>
            </div>

            {isLoading && <p>A carregar produtos...</p>}
            {error && <p>Erro ao carregar produtos. Tente novamente.</p>}
            {!error && !isLoading && filteredProducts.length === 0 && <p>Nenhum produto encontrado.</p>}
            <fieldset disabled={buying} className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                {filteredProducts.map(product =>
                    <ProdutoCard key={product.id} product={product} buttonText="Adicionar" action={() => addProduct(product)} />
                )}
            </fieldset>

            <section className="space-y-3 rounded border bg-blue-50 p-4">
                <h2 className="text-xl font-bold">Carrinho ({cart.length})</h2>
                {cart.length === 0 && <p>Carrinho vazio.</p>}
                <fieldset disabled={buying} className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-3">
                    {cart.map((product, i) =>
                        <ProdutoCard key={i} product={product} buttonText="Remover" action={() => removeProduct(i)} />
                    )}
                </fieldset>
                <p className="font-bold">Total: {total.toFixed(2)} €</p>
                <fieldset disabled={buying} className="flex flex-col items-start gap-3">
                    <input aria-label="Nome" placeholder="Nome" value={name} onChange={e => setName(e.target.value)} />
                    <label className="flex gap-2">
                        <input type="checkbox" checked={student} onChange={e => setStudent(e.target.checked)} />
                        Estudante DEISI
                    </label>
                    <input aria-label="Cupão" placeholder="Cupão de desconto" value={coupon} onChange={e => setCoupon(e.target.value)} />
                    <button disabled={cart.length === 0 || buying} onClick={buy}>{buying ? "A comprar..." : "Comprar"}</button>
                </fieldset>
                {message && <pre className="whitespace-pre-wrap break-words rounded bg-white p-3">{message}</pre>}
            </section>
        </div>
    );
}

export default Page;
