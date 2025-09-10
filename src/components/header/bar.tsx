import Head from "next/head";
import Link from "next/link";
import * as React from "react";
import { useEffect, useState } from "react";
import { slide as Menu } from "react-burger-menu";

interface IBarProps {}

const Bar: React.FunctionComponent<IBarProps> = (props) => {
  const [isMobile, setIsMobile] = useState(false);

  const handleResize = () => {
    console.log("im here");
    if (window.innerWidth <= 900) {
      setIsMobile(true);
    } else if (window.innerWidth >= 900) {
      setIsMobile(false);
    }
  };

  useEffect(() => {
    if (window.innerWidth <= 900) {
      setIsMobile(true);
    }
    window.addEventListener("resize", handleResize);
    console.log(isMobile);
    return () => window.removeEventListener("resize", handleResize);
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="bar">
      <Head>
        <title>Super Laundry Jaya</title>
        <meta
          name="description"
          content="Temukan layanan laundry berkualitas dan ekonomis dari Washteria di Surabaya. Kami menyediakan peralatan laundry, mesin laundry, deterjen laundry, setrikaan uap, speed queen laundry, peluang bisnis laundry, usaha laundry kiloan murah, dan banyak lagi. Bergabunglah dengan franchise kami untuk pertumbuhan bisnis yang efisien dan optimal."
        />
        <link rel="stylesheet" href="/favicon.ico" type="image/x-icon" />
      </Head>

      {isMobile ? (
        <Menu>
          <Link
            id="home"
            className="menu-item"
            href="/"
          >
            Home
          </Link>
          <Link id="about" className="menu-item" href="/tentangKami">
            About Us
          </Link>
          <Link className="menu-item--small" href="/produkKami">
            Products
          </Link>
          <Link className="menu-item--small" href="/mitra">
            Be Our Partner
          </Link>
          <Link className="menu-item--small" href="/kontakKami">
            Contact Us
          </Link>
        </Menu>
      ) : (
        <ul className="ul-bar">
          <li className="li-bar">
            <Link href="/" color="white">
              Home
            </Link>
          </li>
          <li className="li-bar">
            <Link className="aboutUs" href="/tentangKami" color="white">
              About Washteria
            </Link>
          </li>
          <li className="li-bar">
            <Link href="/produkKami" color="white">
              Products
            </Link>
          </li>
          <li className="li-bar">
            <Link className="menu-item--small" href="/mitra">
              Be Our Partner
            </Link>
          </li>
          <li className="li-bar">
            <Link href="/kontakKami" color="white">
              Contact Us
            </Link>
          </li>
        </ul>
      )}
    </div>
  );
};

export default Bar;
