import { StaticImageData } from "next/image";
import Image from "next/image";
import * as React from "react";

interface ILogoProps {
  gambar: StaticImageData;
}

const Logo: React.FunctionComponent<ILogoProps> = (props) => {
  return (
    <div>
      <div className="gambarLogo">
        <Image src={props.gambar} alt="Washteria-Laundry Berkualitas" />
      </div>
    </div>
  );
};

export default Logo;
