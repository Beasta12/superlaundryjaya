import { StaticImageData } from "next/image";
import Image from "next/image";
import Link from "next/link";
import * as React from "react";

interface IFooterProps {
  url: string;
  gambar: StaticImageData;
  keterangan: string;
}

const Footer: React.FunctionComponent<IFooterProps> = (props) => {
  return (
    <Link href={props.url} className="introFooterContainer">
      <div className="gambarFooter">
        <Image
          src={props.gambar}
          alt="Washteria Surabaya - Kami menyediakan peralatan laundry, mesin laundry, deterjen laundry, setrikaan uap, speed queen laundry, peluang bisnis laundry, usaha laundry kiloan murah, dan banyak lagi. Bergabunglah dengan franchise kami untuk pertumbuhan bisnis yang efisien dan optimal."
        />
      </div>
      <div>{props.keterangan}</div>
    </Link>
  );
};

export default Footer;
