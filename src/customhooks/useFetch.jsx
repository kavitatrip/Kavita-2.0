import { useEffect, useState } from "react"

export const useFetch = (url) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        handleFetch();
    }, [url]);

    const handleFetch = async () => {
        try {
            setLoading(true);
            const resposne = await fetch(url);
            const result = await resposne.json();
            setData(result);
        } catch (err) {
            setError(err.message);
            setLoading(false);
        }
    };

    return {data, loading, error}
};