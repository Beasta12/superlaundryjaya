import * as React from "react";
import { useEffect, useState } from "react";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { FreeMode, Pagination, Autoplay } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";

//local image
// import g2 from "../../../../public/assets/2.png";
// import g4 from "../../../../public/assets/4.png";
// import g6 from "../../../../public/assets/6.png";
// import g8 from "../../../../public/assets/8.png";
// import g10 from "../../../../public/assets/10.png";
// import g12 from "../../../../public/assets/12.png";
// import LDL from "../../../../public/assets/LDL.jpg";
// import ST from "../../../../public/assets/ST.jpg";
// import FFL from "../../../../public/assets/FFL.jpg";
// import FMP from "../../../../public/assets/FMP.jpg";
// import FGD from "../../../../public/assets/FGD.jpg";
import warna1 from "@/../../public/newAssets/warna1.png"
import warna2 from "@/../../public/newAssets/warna2.png"
import warna3 from "@/../../public/newAssets/warna3.png"

import g1 from "@/../../public/newAssets/1.png"
import g2 from "@/../../public/newAssets/2.png"
import g3 from "@/../../public/newAssets/3.png"
import g4 from "@/../../public/newAssets/4.png"
import g5 from "@/../../public/newAssets/5.png"
import g6 from "@/../../public/newAssets/6.png"
import g7 from "@/../../public/newAssets/7.png"
import g8 from "@/../../public/newAssets/8.png"
import g9 from "@/../../public/newAssets/9.png"
import g10 from "@/../../public/newAssets/10.png"
import g11 from "@/../../public/newAssets/11.png"

//local component
import Catalog from "../../cards/ProductCard/Catalog";
import Toko from "../../cards/ProductCard/Toko";

interface ISwiperProductProps {
  isToko: boolean;
}

const SwiperProduct: React.FunctionComponent<ISwiperProductProps> = (props) => {
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);

  const setSlidesPreview = () => {
    if (isTablet) {
      return 2;
    }
    if (isMobile) {
      return 1;
    }
    return 3;
  };

  const handleResize = () => {
    if (window.innerWidth <= 900 && window.innerWidth > 600) {
      setIsTablet(true);
      setIsMobile(false);
    } else if (window.innerWidth <= 600) {
      setIsMobile(true);
      setIsTablet(false);
    } else if (window.innerWidth > 900) {
      setIsTablet(false);
      setIsMobile(false);
    }
  };

  useEffect(() => {
    const setScreenState = () => {
      if (window.innerWidth <= 600) {
        setIsMobile(true);
      }
      if (window.innerWidth <= 900 && window.innerWidth > 600) {
        setIsTablet(true);
      }
      window.addEventListener("resize", handleResize);
      console.log(isMobile);
      return () => window.removeEventListener("resize", handleResize);
    }
    setScreenState();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const Catalogs = [
    {
      gambar: g1,
      nama: "Dryer Gas FGD 160GY",
      url: "/",
    },
    {
      gambar: g2,
      nama: "Dryer Gas FGD 160WH",
      url: "/",
    },
    {
      gambar: g3,
      nama: "25Kg Softmount Washer",
      url: "/",
    },
    {
      gambar: g4,
      nama: "40Kg Softmount Washer",
      url: "/",
    },
    {
      gambar: g5,
      nama: "40Kg Tumble Dryer",
      url: "/",
    },
    {
      gambar: g6,
      nama: "Softmount washer",
      url: "/",
    },
    {
      gambar: g7,
      nama: "Stack WD Softmount",
      url: "/",
    },
    {
      gambar: g8,
      nama: "Hardmount Washer",
      url: "/",
    },
    {
      gambar: g9,
      nama: "Single Tumbler Dryer",
      url: "/",
    },
    {
      gambar: g10,
      nama: "Home Style Washer MFP210",
      url: "/",
    },
    {
      gambar: g11,
      nama: "Home Style Washer FFLW1214WX",
      url: "/",
    },
  ];

  const Tokos = [
    { gambar: warna1 },
    { gambar: warna2 },
    { gambar: warna3 },
  ];

  return (

    <div className="product">
      {props.isToko ? (
          <Swiper
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            slidesPerView={1}
            spaceBetween={30}
            freeMode={true}
            pagination={{ clickable: true }}
            modules={[FreeMode, Pagination, Autoplay]}
            className="mySwiper"
          >
            {Tokos.map((toko, index) => {
              return (
                <SwiperSlide key={index}>
                  <Toko gambar={toko.gambar} />
                </SwiperSlide>
              );
            })}
          </Swiper>
      ) : (
        <Swiper
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          slidesPerView={setSlidesPreview()}
          spaceBetween={30}
          freeMode={true}
          pagination={{ clickable: true }}
          modules={[FreeMode, Pagination, Autoplay]}
          className="mySwiper"
        >
          {Catalogs.map((catalog, index) => {
            return (
              <SwiperSlide key={index}>
                <Catalog
                  gambar={catalog.gambar}
                  nama={catalog.nama}
                  url={catalog.url}
                />
              </SwiperSlide>
            );
          })}
        </Swiper>
      )}
    </div>
  );
};

export default SwiperProduct;
