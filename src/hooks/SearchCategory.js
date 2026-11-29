import { useState, useEffect } from "react";

const apiUrl = "http://localhost:3000/products";

export const SearchCategory = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Pega o termo de busca da URL (ex: ?q=camiseta)
  const query = url.get("q") ? url.get("q").toLowerCase().trim() : "";

  useEffect(() => {
    const getData = async () => {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
          throw new Error("Erro ao carregar os produtos");
        }

        const products = await response.json();

        // Se houver uma query, filtra no próprio front-end
        if (query) {
          const filtered = products.filter((product) => {
            const matchName = product.name && product.name.toLowerCase().includes(query);
            const matchCategory = product.category && product.category.toLowerCase().includes(query);

            return matchName || matchCategory;
          });
          setData(filtered);
        } else {
          // Se não houver busca, retorna todos
          setData(products);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    getData();
  }, [query]); // Roda novamente sempre que a query da URL mudar

  return { data, loading, error };
};
