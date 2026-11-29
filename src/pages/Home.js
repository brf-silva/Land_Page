//styles
import style from "../css/Home.module.css";

import { useState } from "react";

//assets
import imgP1 from "../assets/images/imgP1.png";
import imgP2 from "../assets/images/imgP2.png";
import imgP3 from "../assets/images/imgP3.png";

//sgvs
import { ReactComponent as ArrowR } from "../assets/icons/arrow-right-circle-fill.svg";
import { ReactComponent as ArrowL } from "../assets/icons/arrow-left-circle-fill.svg";

const Home = () => {
  const images = [imgP1, imgP2, imgP3];
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    setIndex((prevIndex) => (prevIndex + 1) % images.length);
  };

  const handlePrev = () => {
    setIndex((prevIndex) => (prevIndex - 1) % images.length);
  };

  return (
    <div>
      <div className={style.slide_container}>
        <div
          className={style.slide}
          style={{ transform: `translateX(-${index * 100}%)` }}>
          {images.map((image) => (
            <img
              src={image}
              alt="article"
              key={images}
            />
          ))}
        </div>

        <span
          className={style.back_1}
          onClick={handlePrev}>
          <ArrowL className={style.svg} />
        </span>
        <span
          className={style.skip_1}
          onClick={handleNext}>
          <ArrowR className={style.svg} />
        </span>
      </div>
      <div className={style.second_line}></div>
    </div>
  );
};

export default Home;
