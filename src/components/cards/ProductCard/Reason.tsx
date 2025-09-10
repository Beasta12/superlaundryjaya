import { StaticImageData } from "next/image";
import Image from "next/image";
import * as React from 'react';

interface IReasonProps {
  gambar: StaticImageData;
  judul: string;
  keterangan: string;
}

const Reason: React.FunctionComponent<IReasonProps> = (props) => {
  return (
    <div className="borderReason">
      <div className="gambarReason">
      <Image src={props.gambar} alt="Washteria-Laundry Berkualitas"/>
    </div>
    <strong className="judulReason">{props.judul}</strong>
    <div>{props.keterangan}</div>
    </div>
  );
};

export default Reason;
