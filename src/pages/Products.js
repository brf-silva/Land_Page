import { Link } from "react-router-dom";
import style from "../css/Products.module.css";

import { useFetch } from "../hooks/useGetProducts";

//assets
import produto1 from "../assets/images/produto 1.png";
import produto2 from "../assets/images/produto 2.png";
import produto3 from "../assets/images/produto 3.png";

const Products = () => {
  const url = "http://localhost:3000/products";
  const { data: products, loading, error } = useFetch(url);

  const images = [produto1, produto2, produto3];

  return (
    <div>
      <div className={style.container}>
        <h1>Todos os Produtos:</h1>
        <div className={style.container_product}>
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
                          src={images[index]}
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
        </div>
      </div>
    </div>
  );
};

export default Products;
