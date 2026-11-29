//hooks
import { NavLink, useNavigate } from "react-router-dom";
import { useRef, useState } from "react";

//style
import style from "../css/Navbar.module.css";

//assets
import { ReactComponent as Lupa } from "../assets/icons/lupa.svg";
import { ReactComponent as Logo } from "../assets/icons/blackwolf_logo.svg";

const Navbar = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const searchInputRef = useRef(null);

  const handleClear = () => {
    setSearchTerm("");
    searchInputRef.current.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate(url);
    setSearchTerm("");
  };

  const url = `/search?q=${searchTerm}`;

  return (
    <nav>
      <ul className={style.horizontal}>
        <div className={style.order}>
          <div>
            <li className={style.item_container}>
              <NavLink to="/">
                <Logo className={style.logo} />
              </NavLink>
            </li>
          </div>
          <div>
            <li className={style.item_container}>
              <NavLink to="/search?q=mouse">Mouses</NavLink>
            </li>
            <li className={style.item_container}>
              <NavLink to="/search?q=teclado">Teclados</NavLink>
            </li>
            <li className={style.item_container}>
              <NavLink to="/search?q=headset">Headset</NavLink>
            </li>
            <li className={style.item_container}>
              <NavLink to="/products">Catalogo</NavLink>
            </li>
            <li className={style.item_container}>
              <NavLink to="/about">Sobre</NavLink>
            </li>
            <li className={style.item_container}>
              <form
                className={style.search_container}
                onSubmit={handleSubmit}>
                <Lupa className={style.search_icon} />

                <input
                  ref={searchInputRef}
                  className={style.search}
                  type="search"
                  placeholder="Pesquisar"
                  onChange={(e) => setSearchTerm(e.target.value)}
                  value={searchTerm}
                  name="search"
                />

                {searchTerm.trim() !== "" && (
                  <button
                    type="button"
                    className={style.clear_btn}
                    onClick={handleClear}>
                    &times;
                  </button>
                )}
              </form>
            </li>
          </div>
        </div>
      </ul>
    </nav>
  );
};

export default Navbar;
