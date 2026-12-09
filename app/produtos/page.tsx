"use client";

import useSWR from "swr";
import { Product } from "@/models/interfaces";

const fetcher = async (url: string) => {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Error");
    }

    return response.json();
}

function Page() {
    const { data, error, isLoading } = useSWR<Product[]>(
        "https://deisishop.pw.deisi.ulusofona.pt/products",
        fetcher
    );

    if (isLoading) {
        return <p>A carregar produtos...</p>;
    }

    if (error) {
        return <p>Erro ao carregar produtos.</p>;
    }

    return (
        <div>
            {JSON.stringify(data)}
        </div>
    );
}

export default Page;