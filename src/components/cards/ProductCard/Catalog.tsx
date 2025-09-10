import { StaticImageData } from 'next/image';
import Link from "next/link";
import Image from "next/image";
import * as React from 'react';

interface ICatalogProps {
    gambar: StaticImageData;
    nama: string;
    url: string;
}

const Catalog: React.FunctionComponent<ICatalogProps> = (props) => {
  return (
    <Link href={props.url} className='borderCatalog'>
        <div className='gambarCatalog'>
        <Image src={props.gambar} alt="Washteria-Laundry Berkualitas"/>
        </div>
        <div className='namaCatalog'>{props.nama}</div>
    </Link>
  );
};

export default Catalog;
