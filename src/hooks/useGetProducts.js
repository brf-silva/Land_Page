import { useState, useEffect } from "react";

export const useFetch = (url) => {
  //data
  const [data, setData] = useState(null);

  //states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);

      try {
        const res = await fetch(url);
        const json = await res.json();

        setData(json);
      } catch (error) {
        setError("Houve algum erro ao carregar os dados!");
      }

      setLoading(false);
    };

    fetchData();
  }, [url]);

  return { data, error, loading, url };
};

export const SingleFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const singleProduct = async () => {
      setLoading(true);

      try {
        const res = await fetch(url);
        const json = await res.json();

        setData(json);
      } catch (error) {
        setError(error);
      }

      setLoading(false);
    };

    singleProduct();
  }, [url]);

  return { data, loading, error };
};
