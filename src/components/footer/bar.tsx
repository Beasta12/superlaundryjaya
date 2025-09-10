import * as React from "react";
import Email from "../../../public/assets/Email.png";
import Ig from "../../../public/assets//Ig.png";
import BLogoWa from "../../../public/assets//BLogoWa.png";
import Gps from "../../../public/assets//Gps.png";
import Footer from "../cards/ProductCard/Footer";

const FooterBar: React.FunctionComponent = () => {
  const Footers = [
    {
      link: "https://www.google.com/maps/place/WASHTERIA+SURABAYA+%7C+SAMEDAY+SERVICE+LAUNDRY/@-7.277348,112.681348,17z/data=!4m6!3m5!1s0x2dd7fd3bd68f5e6b:0xa1bb1d3faca65d7c!8m2!3d-7.2773476!4d112.6813478!16s%2Fg%2F11t5tdkrqh?hl=en&entry=ttu&g_ep=EgoyMDI1MDIwNS4xIKXMDSoJLDEwMjExMjM0SAFQAw%3D%3D",
      gambar: Gps,
      keterangan:
        "Jl. Raya Darmo Permai Selatan No.85",
    },
    {
      link: "https://wa.me/6285189354723",
      gambar: BLogoWa,
      keterangan: "+6285189354723 / +6287776555407",
    },
    { link: "/", gambar: Email, keterangan: "washteriasby@gmail.com" },
    {
      link: "https://www.instagram.com/laundrymachinesby/",
      gambar: Ig,
      keterangan: "@laundrymachinesby",
    },
  ];

  return (
    <div className="footer">
      <div className="introFooter">Our Contact</div>
      {Footers.map((footer, index) => {
        return (
          <Footer
            key={index}
            url={footer.link}
            gambar={footer.gambar}
            keterangan={footer.keterangan}
          />
        );
      })}
    </div>
  );
};

export default FooterBar;
