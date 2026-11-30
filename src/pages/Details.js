import { SingleFetch } from "../hooks/useGetProducts";
import { useParams } from "react-router-dom";
import style from "../css/Details.module.css";
import produto1 from "../assets/images/produto 1.png";
import produto2 from "../assets/images/produto 2.png";
import produto3 from "../assets/images/produto 3.png";

const Details = () => {
  const { id } = useParams();
  const url = `http://localhost:3000/products/${id}`;
  const { data: product, loading, error } = SingleFetch(url);

  let image;

  if (id === "1") {
    image = produto1;
  } else if (id === "2") {
    image = produto2;
  } else if (id === "3") {
    image = produto3;
  }

  return (
    <div className={style.container}>
      {loading && <p>carregando...</p>}
      {error && <p>{error}</p>}
      {product && (
        <>
          <h1>Detalhes do produto: {product.name}</h1>

          <div className={style.item_container}>
            <div className={style.card}>
              <div className={style.image}>
                <img
                  src={image}
                  alt={product.id}
                />
              </div>
              <div className={style.information}>
                <h2>R${product.price}</h2>
                <div>
                  <p>Descrição: {product.description}</p>
                </div>
                <p>Categoria: {product.category}</p>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Details;
