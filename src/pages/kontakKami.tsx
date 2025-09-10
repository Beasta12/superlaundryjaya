import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import Head from "next/head";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faWhatsapp, faFontAwesome } from "@fortawesome/free-brands-svg-icons";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";

//local components
import Footer from "../components/cards/ProductCard/Footer";
import Gps from "../../public/assets/Gps.png";
import Email from "../../public/assets/Email.png";
import Ig from "../../public/assets/Ig.png";
import BLogoWa from "../../public/assets/BLogoWa.png";
import LogoWash from "../../public/assets/Logo.png";
import Logo from "../components/cards/ProductCard/Logo";
import Bar from "../components/header/bar";
import FooterBar from "../components/footer/bar";
import LogoBar from "../components/cards/ProductCard/logo/bar";

interface IKontakKamiProps {}

const Logos = [{ gambar: LogoWash }];

const KontakKami: React.FunctionComponent<IKontakKamiProps> = (props) => {
  return (
    <div className="container">
      <LogoBar />
      <Bar />
      <div className="bIntro">Contact Us</div>
      <div>
        <hr />
      </div>
      <div className="listContact">
        <div className="ContainerOurContact">
          <div className="Caption">
            <div className="captionIcon">
              <FontAwesomeIcon icon={faWhatsapp} />
            </div>
            <b>Whatsapp</b>
            <div className="keteranganCaption">085189354723/087776555407</div>
          </div>
          <div className="linkContact">
            <Link href="https://wa.me/6285189354723">Klik disini</Link>
          </div>
        </div>
        <div className="ContainerOurContact">
          <div className="Caption">
            <div className="captionIcon">
              <FontAwesomeIcon icon={faEnvelope} />
            </div>
            <b>Email</b>
            <div className="keteranganCaption">washteriasby@gmail.com</div>
          </div>
          <div className="linkContact">
            <Link href="https://mail.google.com/">Klik disini</Link>
          </div>
        </div>
        <div className="ContainerOurContact">
          <div className="Caption">
            <div className="captionIcon">
              <FontAwesomeIcon icon={faInstagram} />
            </div>
            <b>Instagram</b>
            <div className="keteranganCaption">@laundrymachinesby</div>
          </div>
          <div className="linkContact">
            <Link href="https://www.instagram.com/laundrymachinesby/">
              Klik disini
            </Link>
          </div>
        </div>
      </div>
      <div className="intro">Location</div>
      <div className="gMap">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3957.6707654507663!2d112.68041791472265!3d-7.278251894746669!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2dd7fd3bd68f5e6b%3A0xa1bb1d3faca65d7c!2sWASHTERIA%20SURABAYA%20%7C%20SAMEDAY%20SERVICE%20LAUNDRY!5e0!3m2!1sen!2sid!4v1670888000058!5m2!1sen!2sid"
          width="800"
          height="550"
          loading="lazy"
        ></iframe>
      </div>
      <FooterBar />
    </div>
  );
};

export default KontakKami;
