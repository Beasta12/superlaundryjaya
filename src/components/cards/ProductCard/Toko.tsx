import { StaticImageData } from "next/image";
import Image from "next/image";
import * as React from "react";

interface ITokoProps {
  gambar: StaticImageData;
}

const Toko: React.FunctionComponent<ITokoProps> = (props) => {
  return (
    <div className="gambarToko">
      <Image src={props.gambar} alt="Washteria-Laundry Berkualitas" />
    </div>
  );
};

export default Toko;
