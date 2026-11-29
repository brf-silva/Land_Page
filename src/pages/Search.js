import { Link, useSearchParams } from "react-router-dom";

import style from "../css/Products.module.css";

import { SearchCategory } from "../hooks/SearchCategory";

//assets
import produto1 from "../assets/images/produto 1.png";
import produto2 from "../assets/images/produto 2.png";
import produto3 from "../assets/images/produto 3.png";

const Search = () => {
  const [searchUrl] = useSearchParams();
  const query = searchUrl.get("q");
  const { data: products, loading, error } = SearchCategory(searchUrl);

  const images = [produto1, produto2, produto3];

  const getProductImage = (product, index) => {
    // Se o usuário digitou algo na busca (query existe)
    if (query) {
      const lowerQuery = query.toLowerCase();
      if (lowerQuery.includes("headset") || lowerQuery.includes("vortex")) {
        return produto1;
      } else if (lowerQuery.includes("teclado") || lowerQuery.includes("void")) {
        return produto2;
      } else if (lowerQuery.includes("mouse") || lowerQuery.includes("nexus")) {
        return produto3;
      }
    }

    // Se o query for null ou não cair nas condições acima,
    // usa a imagem correspondente ao índice do produto no array (com fallback para a primeira)
    return images[index % images.length];
  };

  return (
    <div className={style.container}>
      <h1>Resultados da Pesquisa: {query}</h1>

      <div className={style.container_product}>
        {products ? (
          <>
            {error && <p>{error}</p>}
            {loading && <p>Carregando...</p>}
            {products &&
              products.map((product, index) => (
                <>
                  <div
                    className={style.card}
                    key={product.id}>
                    <div className={style.product}>
                      <Link to={`/details/${product.id}`}>
                        <div className={style.img_container}>
                          <img
                            src={getProductImage(product, index)}
                            alt={product.name}
                          />
                        </div>
                        <h1>{product.name}</h1>

                        <div className={style.information}>
                          <p>R${product.price}</p>
                          <p>{product.description}</p>
                        </div>
                      </Link>
                    </div>
                  </div>
                </>
              ))}
          </>
        ) : (
          <p style={{ color: "white" }}>Não foi possivel encontrar este produto</p>
        )}
      </div>
    </div>
  );
};

export default Search;
