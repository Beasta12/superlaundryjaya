import * as React from "react";
import {
  Accordion,
  AccordionItem,
  AccordionItemHeading,
  AccordionItemButton,
  AccordionItemPanel,
} from "react-accessible-accordion";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/pagination";
import Image from "next/image";
import Link from "next/link";

//local components
import Bar from "../components/header/bar";
import Footer from "../components/cards/ProductCard/Footer";
import Reason from "../components/cards/ProductCard/Reason";

//local images
import Logo from "../components/cards/ProductCard/Logo";
import Gps from "../../public/assets/Gps.png";
import BLogoWa from "../../public/assets/BLogoWa.png";
import Email from "../../public/assets/Email.png";
import Ig from "../../public/assets/Ig.png";
import LogoWash from "../../public/assets/Logo.png";
import TopazNoBg from "../../public/assets/Topaz-removebg-preview.png";
import EmeraldNoBg from "../../public/assets/Emeraldbgremove.png";
import Om from "../../public/assets/Om.png";
import Ap from "../../public/assets/Ap.png";
import Aset from "../../public/assets/Aset.png";
import Ud from "../../public/assets/UD.png";
import Lu from "../../public/assets/LU.png";
import Thu from "../../public/assets/THU.png";
import FooterBar from "../components/footer/bar";
import LogoBar from "../components/cards/ProductCard/logo/bar";

interface IMitraProps {}

const Mitra: React.FunctionComponent<IMitraProps> = (props) => {
  const Logos = [{ gambar: LogoWash }];

  const Reasons = [
    {
      gambar: Om,
      judul: "Open Management",
      keterangan: "(Transpransi)",
    },
    {
      gambar: Ap,
      judul: "Autopilot",
      keterangan: "Management Fee 12% dari Revenu (Omset)",
    },
    {
      gambar: Aset,
      judul: "Aset 100% Milik Investor",
      keterangan: "",
    },
  ];

  const Mitras = [
    {
      gambar: Ud,
      judul: "Usaha dikelola",
      keterangan: "",
    },
    {
      gambar: Lu,
      judul: "Laporan Usaha",
      keterangan: "",
    },
    {
      gambar: Thu,
      judul: "Terima Hasil Usaha",
      keterangan: "",
    },
  ];

  return (
    <div className="container">
      <LogoBar />
      <Bar />
      <div className="bIntro">Be Our Partner</div>
      <div className="cIntro">Anda berinvestasi - Kami yang bekerja</div>
      <div>
        <hr />
      </div>
      <div className="containerMitra">
        <div className="alasan">
          {Mitras.map((reason, index) => {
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
        <div className="containerFranchiseFranchisor">
          <div className="franchiseContainer">
            <div className="judulFranchise">Franchise</div>
            <div>
              <ul className="contentFranchise">
                <li>
                  Mendukung, mengawasi dan memberikan masukkan kepada tim
                  managemen washteria dalam menjalankan program / aktivitas
                  operasional dan pertumbuhan kemajuan gerai
                </li>
                <li>
                  Memberikan kepercayaan kepada franchisor untuk mengelola
                  rekening bank atas nama owner / pemilik outlet
                </li>
              </ul>
            </div>
          </div>
          <div className="franchisorContainer">
            <div className="judulFranchise">Franchisor</div>
            <div>
              <ul className="contentFranchise">
                <li>Pengadaan sistem operasi laundry</li>
                <li>Perekrutan, penggantian & pelatihan SDM</li>
                <li>Segala bentuk pelayanan laundry</li>
                <li>Menyediakan laporan usaha bulanan</li>
                <li>Pengadaan utilitas operasional laundry</li>
                <li>
                  Mengajukan & mengelola kegiatan perawatan mesin kepada
                  investor setiap 6 bulan sekali
                </li>
              </ul>
            </div>
          </div>
        </div>
        <div className="intro">Benefit</div>
        <div>
          <hr />
        </div>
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
      </div>
      <FooterBar />
    </div>
  );
};

export default Mitra;
