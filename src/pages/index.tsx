import * as React from "react";
import { NextPage } from "next";
import Image from "next/image";

//local images
import LogoWash from "../../public/assets/Logo.png";
import Ctb from "../../public/assets/Ctb.png";
import Ti from "../../public/assets/Ti.png";
import La from "../../public/assets/La.png";
import Easms from "../../public/assets/Easms.png";
import Mptp from "../../public/assets/Mptp.png";
import Moos from "../../public/assets/Moos.png";
import Gps from "../../public/assets/Gps.png";
import Email from "../../public/assets/Email.png";
import Ig from "../../public/assets/Ig.png";
import BLogoWa from "../../public/assets/BLogoWa.png";
import LogoWa from "../../public/assets/LogoWa.png";

//local components
import Bar from "../components/header/bar";
import Logo from "../components/cards/ProductCard/Logo";
import Reason from "../components/cards/ProductCard/Reason";
import SwiperProduct from "../components/swiper/SwiperProduct/swiperProduct";
import Link from "next/link";
import FooterBar from "../components/footer/bar";
import LogoBar from "../components/cards/ProductCard/logo/bar";

const Home: NextPage = () => {
  const isToko = true;
  const Logos = [{ gambar: LogoWash }];
  const Reasons = [
    {
      gambar: Ctb,
      judul: "Core Team Background",
      keterangan:
        "Dikelola oleh para expert di Industri laundry untuk meningkatkan bisnis secara efisien dan eksponensial.",
    },
    {
      gambar: Ti,
      judul: "Technology Innovation",
      keterangan:
        "Aplikasi system IOT untuk mengontrol mesin dan menyediakan dasbor digital khusus untuk memudahkan para mitra.",
    },
    {
      gambar: La,
      judul: "Location Assessment",
      keterangan:
        "Tim washteria akan melakukan survey lokasi dalam menentukan lokasi laundry yang tepat serta melihat potensi market dari segi harga dan kompetitor.",
    },
    {
      gambar: Easms,
      judul: "Equipment's After Sales & Maintenance Support",
      keterangan:
        "Teknisi washteria tersebar di seluruh cabang kota dan siap untuk mengatasi masalah atas peralatan, spare part, serta servis rutin untuk menunjang oprasional laundry.",
    },
    {
      gambar: Mptp,
      judul: "Manpower Recruitment, Training & Placement",
      keterangan:
        "Washteria menyediakan pelatihan bagi staf serta memastikan para staf siap mengelola operasi harian laundry.",
    },
    {
      gambar: Moos,
      judul: "Marketing Online & Offline Support",
      keterangan:
        "Washteria siap dalam perencanaan strategi marketing serta untuk meningkatkan omest bisnis baik secara online/offline.",
    },
  ];
  const Footers = [
    {
      link: "https://www.google.com/maps/place/WASHTERIA+SURABAYA+%7C+SAMEDAY+SERVICE+LAUNDRY/@-7.277348,112.681348,17z/data=!4m6!3m5!1s0x2dd7fd3bd68f5e6b:0xa1bb1d3faca65d7c!8m2!3d-7.2773476!4d112.6813478!16s%2Fg%2F11t5tdkrqh?hl=en&entry=ttu&g_ep=EgoyMDI1MDIwNS4xIKXMDSoJLDEwMjExMjM0SAFQAw%3D%3D",
      gambar: Gps,
      keterangan:
        "Jl. Raya Darmo Permai Selatan No.85, Pradahkalikendal, Kec. Dukuhpakis, Surabaya, Jawa Timur",
    },
    {
      link: "https://wa.me/6285189354723",
      gambar: BLogoWa,
      keterangan: "+6285189354723 / +6287776555407",
    },
    { link: "/", gambar: Email, keterangan: "washteriasby@gmail.com" },
    { link: "https://www.instagram.com/laundrymachinesby/", gambar: Ig, keterangan: "@laundrymachinesby" },
  ];

  return (
    <div className="container">
      <LogoBar />
      <Bar />
      <div className="bIntro">Welcome to Beyond Laundry Care </div>
      <div className="cIntro">With Foggia Commercial Eguipment</div>
      <div>
        <hr />
      </div>
      <SwiperProduct isToko={isToko} />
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
      <div className="intro">Products</div>
      <SwiperProduct isToko={false} />
      <div className="intro">Location</div>
      <div className="gMap">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.6707654507663!2d112.68041791472265!3d-7.278251894746669!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fd3bd68f5e6b%3A0xa1bb1d3faca65d7c!2sWASHTERIA%20SURABAYA%20%7C%20SAMEDAY%20SERVICE%20LAUNDRY!5e0!3m2!1sen!2sid!4v1670888000058!5m2!1sen!2sid"
          width="800"
          height="550"
          loading="lazy"
        ></iframe>
      </div>
      <div className="intro">Contact Washteria At</div>
      <div className="contact">
        <Link className="linkWa" href="https://wa.me/6285189354723">
          <div className="logoWa">
            <Image src={LogoWa} alt="Washteria-Laundry Berkualitas" />
          </div>
          Tim Sales
        </Link>
        <Link className="linkWa" href="https://wa.me/6287776555407">
          <div className="logoWa">
            <Image src={LogoWa} alt="Washteria-Laundry Berkualitas" />
          </div>
          Tim Sales 2
        </Link>
      </div>
      <FooterBar />
    </div>
  );
};

export default Home;
