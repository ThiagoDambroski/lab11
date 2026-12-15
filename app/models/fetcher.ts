export const api = "https://deisishop.pw.deisi.ulusofona.pt";

export const fetcher = async (url: string) => {
    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Error");
    }

    return response.json();
}
