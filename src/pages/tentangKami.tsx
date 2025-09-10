import * as React from "react";
import Image from "next/image";
import Link from "next/link";

//local components
import Footer from "../components/cards/ProductCard/Footer";
import Logo from "../components/cards/ProductCard/Logo";
import Reason from "../components/cards/ProductCard/Reason";
import Bar from "../components/header/bar";

//local images
import Toko from "../../public/assets/Toko.jpeg";
import Ctb from "../../public/assets/Ctb.png";
import Ti from "../../public/assets/Ti.png";
import La from "../../public/assets/La.png";
import Easms from "../../public/assets/Easms.png";
import Mptp from "../../public/assets/Mptp.png";
import Moos from "../../public/assets/Moos.png";
import Gps from "../../public/assets/Gps.png";
import Telp from "../../public/assets/Telp.png";
import Email from "../../public/assets/Email.png";
import LogoWash from "../../public/assets/Logo.png";
import Ig from "../../public/assets/Ig.png";
import FooterBar from "../components/footer/bar";
import LogoBar from "../components/cards/ProductCard/logo/bar";



interface ITentangKamiProps {}

const Logos = [{ gambar: LogoWash }];

const Reasons = [
  {
    gambar: Ctb,
    judul: "Core Team Background",
    keterangan:
      "Dikelola oleh para expert di Industri laundry. Trained USA, Belgium, Czech, Italy oleh karena itu, kami tahu cara tepat untuk meningkatkan bisnis secara efisien dan eksponensial.",
  },
  {
    gambar: Ti,
    judul: "Technology Innovation",
    keterangan:
      "Aplikasi system Iot untuk mengontrol mesin dan menyediakan dasbor digital khusus mitra untuk memudahkan dalam memonitor manajemen dan operasional laundry.",
  },
  {
    gambar: La,
    judul: "Location Assessment",
    keterangan:
      "Tim akan melakukan survey lokasi untuk menentukan laundry yang tepat, untuk melihat potensi market, price dan competitor.",
  },
  {
    gambar: Easms,
    judul: "Equipment's After Sales & Maintenance Support",
    keterangan:
      "Teknisi yang teresebar di seluruh Indonesia dan spare part untuk mengatasi masalah peralatan apa pun yang terjadi & service rutin untuk menunjang oprasional laundry.",
  },
  {
    gambar: Mptp,
    judul: "Manpower Recruitment, Training & Placement",
    keterangan:
      "Kami menyediakan pelatihan staf untuk memastikan mereka siap dan teredukasi untuk menjalankan bisnis ini dan mengelola operasi harian laundry",
  },
  {
    gambar: Moos,
    judul: "Marketing Onlinee & Offline Support",
    keterangan:
      "Tim marketing washteria sudah memiliki rencana dan strategi marketing serta branding untuk meningkatkan bisnis omest baik online /ofline.",
  },
];

const TentangKami: React.FunctionComponent<ITentangKamiProps> = (props) => {
  return (
    <div className="container">
      <LogoBar />
      <Bar />
      <div className="bIntro">About Washteria</div>
      <div>
        <hr />
      </div>
      <div className="descToko">
        <div className="gToko">
          <Image src={Toko} alt="Washteria-Laundry Berkualitas" />
        </div>
        <div className="containerdToko">
          <div className="dToko">
            Washteria, merupakan sebuah usaha layanan laundry yang terdapat di
            beberapa kota di Indonesia termasuk Surabaya. Wastheria mengusung
            merek-merek dengan kualitas yang terbukti handal untuk memastikan
            kesinambungan operasional.
          </div>
          <div className="dToko">
          Seiring dengan perkembangan zaman, wastheria telah bertransformasi menjadi yang terdepan dalam layanan laundry. Dengan teknologi jaringan nirkable. Hingga saat ini washteria terus berinovasi untuk memberikan akurasi serta kemudahan bagi investor untuk memonitor investasinya kapan saja dan dimana saja.
          </div>
        </div>
      </div>
      <div className="intro">Washteria Services</div>
      <div className="alasan">
        {Reasons.map((reason, index) => {
          return (
            <Reason
              key={index}
              gambar={reason.gambar}
              judul={reason.judul}
              keterangan={reason.keterangan}
            />
          );
        })}
      </div>
      <FooterBar /> 
    </div>
  );
};

export default TentangKami;
