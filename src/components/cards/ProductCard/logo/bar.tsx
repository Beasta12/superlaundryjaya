import Link from "next/link";
import * as React from "react";

import LogoWash from "../../../../../public/newAssets/foggialogo.png";
import Logo from "../Logo";

interface ILogoBarProps {}

const LogoBar: React.FunctionComponent = () => {
  const Logos = [{ gambar: LogoWash }];
  return (
    <div className="header">
      <Link href="/">
        {Logos.map((logo, index) => {
          return <Logo gambar={logo.gambar} key={index} />;
        })}
      </Link>
    </div>
  );
};

export default LogoBar;
