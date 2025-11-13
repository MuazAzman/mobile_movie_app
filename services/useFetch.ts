import { useEffect, useState } from "react";

//todo useFetch ni sebuah barang yang lengkap ada fetch, loading, error, store
const useFetch = <T>(fetchFunction: () => Promise<T>, autoFetch = true) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  //todo fetchData untuk mengawal proses dapatkan data daripada database/TMDB
  const fetchData = async () => {
    try {
      setLoading(true);
      setError(null);

      //todo tunggu fetchFunction dapatkan data daripada TMDB
      const result = await fetchFunction();

      setData(result);
    } catch (err) {
      //@ts-ignore
      setError(err instanceof Error ? err : new Error("An error occured"));
    } finally {
      setLoading(false);
    }
  };
  //todo Untuk reset balik process
  const reset = () => {
    setData(null);
    setLoading(false);
    setError(null);
  };

  //todo kod ini dijalankan secara automatik setelah apps dibuka (hanya jalan sekali sahaja)
  useEffect(() => {
    if (autoFetch) {
      fetchData();
    }
  }, []);
  return { data, loading, error, refetch: fetchData, reset };
};

export default useFetch;
