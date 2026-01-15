import { useEffect, useState } from "react";

export const useFetch = <T>({ url }: { url: string }) => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<unknown>(null);

  useEffect(() => {
    let mounted = true;

    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(url);
        if (!response.ok) throw new Error("Failed to fetch");

        const apiData: T = await response.json();

        if (mounted) {
          setData(apiData);
          setError(null);
        }
      } catch (err) {
        if (mounted) {
          setError(err);
          setData(null);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };

    fetchData();
    return () => {
      mounted = false;
    };
  }, [url]);

  return { data, loading, error };
};
