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
import SwiperProduct from "../components/swiper/SwiperProduct/swiperProduct";

import paketB from "../../public/assets/paketB.png";

import paket1 from "@/../../public/newAssets/Paket1.jpg";
import paket2 from "@/../../public/newAssets/Paket2.jpg";
import paketBasic from "@/../../public/newAssets/PaketBasic.jpg";
import paketPremium from "@/../../public/newAssets/PaketPremium.jpg";
import paketSelfServiceLaundry from "@/../../public/newAssets/PaketSelfServiceLaundry.jpg";

import QB from "../../public/assets/quantumBasic.png";
import QS from "../../public/assets/quantumSilver.png";
import QP from "../../public/assets/quantumPlatinum.png";
import QG from "../../public/assets/quantumGold.png";
import LogoWash from "../../public/assets/Logo.png";
import LogoWa from "../../public/assets/LogoWa.png";
import Om from "../../public/assets/Om.png";
import Ap from "../../public/assets/Ap.png";
import Aset from "../../public/assets/Aset.png";
import FooterBar from "../components/footer/bar";
import LogoBar from "../components/cards/ProductCard/logo/bar";

interface IProdukKamiProps {}

const ProdukKami: React.FunctionComponent<IProdukKamiProps> = (props) => {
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

  return (
    <div className="container">
      <LogoBar />
      <Bar />
      <div className="bIntro">Products</div>
      <div>
        <hr />
      </div>
      <SwiperProduct isToko={false} />
      <div className="intro">Our Package</div>
      <Accordion allowMultipleExpanded={true} allowZeroExpanded={true}>
        {/* <AccordionItem>
          <AccordionItemHeading>
            <AccordionItemButton>
              <b>Paket B</b>
            </AccordionItemButton>
          </AccordionItemHeading>
          <AccordionItemPanel>
            <div>
              <div className="containerPaket">
                <div className="gPaket">
                  <Image className="gPaketDetail" src={paketB} alt="Washteria-Laundry Berkualitas" />
                </div>
                <div className="containerKeteranganPaket">
                  <div className="judulKeteranganPaket">
                    <b>PAKET B</b>
                    <b className="subJudulKeteranganPaket">Equipment Detail</b>
                  </div>
                  <div className="garis">
                    <hr />
                  </div>
                  <div className="containerDetailKeteranganPaket">
                    <div className="containerDetailKeteranganPaketKiri">
                      <div className="DetailKeteranganPaket">
                        <div>Mesin Foggia Capacity 21 Kg</div>
                        <div>5 Unit</div>
                      </div>
                      <div className="DetailKeteranganPaket">
                        <div>Drayer Speedqueen Capacity 16 Kg</div>
                        <div>3 Unit</div>
                      </div>
                      <div className="DetailKeteranganPaket">
                        <div>Setrika Uap Nagatomo 25 Liter 2 Kepala</div>
                        <div>1 Unit</div>
                      </div>
                      <div className="DetailKeteranganPaket">
                        <div>Detergent</div>
                        <div>100 Liter</div>
                      </div>
                      <div className="DetailKeteranganPaket">
                        <div>Parfume</div>
                        <div>25 Liter</div>
                      </div>
                      <div className="DetailKeteranganPaket">
                        <div>Parfume Spayer</div>
                        <div>2 Unit</div>
                      </div>
                      <div className="DetailKeteranganPaket">
                        <div>Timbangan Digital</div>
                        <div>1 Unit</div>
                      </div>
                      <div className="DetailKeteranganPaket">
                        <div>Printer Termal</div>
                        <div>1 Unit</div>
                      </div>
                      <div className="DetailKeteranganPaket">
                        <div>Gadget</div>
                        <div>1 Unit</div>
                      </div>
                      <div className="DetailKeteranganPaket">
                        <div>Rak Baju</div>
                        <div>1 Unit</div>
                      </div>
                      <div className="DetailKeteranganPaket">
                        <div>Meja lipat </div>
                        <div>1 Unit</div>
                      </div>
                      <div className="DetailKeteranganPaket">
                        <div>Meja Kasir</div>
                        <div>1 Unit</div>
                      </div>
                      <div className="DetailKeteranganPaket">
                        <div>Meja Setrika Non Vacum</div>
                        <div>1 Unit</div>
                      </div>
                      <div className="DetailKeteranganPaket">
                        <div>Kursi Lipat</div>
                        <div>2 Unit</div>
                      </div>
                      <div className="DetailKeteranganPaket">
                        <div>Keranjang</div>
                        <div>6 Unit</div>
                      </div>
                      <div className="DetailKeteranganPaket">
                        <div>Plastik</div>
                        <div>9 Kg</div>
                      </div>
                      <div className="DetailKeteranganPaket">
                        <div>Atk dan Alat Kebersihan</div>
                        <div>1 Paket</div>
                      </div>
                    </div>
                    <div className="containerDetailKeteranganPaketKanan">
                      <div className="headerTools">
                        <b>
                          Design Interior, Renovasi & Partisi Pos IOT (
                          Subcription 12 Bulan)
                        </b>
                      </div>
                      <div className="Tools">
                        <div className="headerTools">
                          <b>Equipment & Instalasi</b>
                        </div>
                        <div className="DetailKeteranganPaket">
                          <div>
                            Design Interior, Renovasi dan Pemasangan Partisi
                          </div>
                        </div>
                        <div className="DetailKeteranganPaket">
                          <div>Instalasi Listrik mesin + Material</div>
                        </div>
                        <div className="DetailKeteranganPaket">
                          <div>Instalasi Air Beresih, Air kotor + Material</div>
                        </div>
                        <div className="DetailKeteranganPaket">
                          <div>Instalasi Pembuangan Hawa Panas + Material</div>
                        </div>
                        <div className="DetailKeteranganPaket">
                          <div>Instalasi Gas + Material</div>
                        </div>
                        <div className="DetailKeteranganPaket">
                          <div>Tabung Gas 12 Kg</div>
                          <div>3 Unit</div>
                        </div>
                        <div className="headerTools">
                          <b>Marketing Tools</b>
                        </div>
                        <div className="DetailKeteranganPaket">
                          <div>Signboard/Neon Box</div>
                          <div>1 Unit</div>
                        </div>
                        <div className="DetailKeteranganPaket">
                          <div>Flayer/Banner</div>
                        </div>
                        <div className="DetailKeteranganPaket">
                          <div>Design Logo</div>
                        </div>
                        <div className="DetailKeteranganPaket">
                          <div>Instagram Ads</div>
                        </div>
                        <div className="DetailKeteranganPaket">
                          <div>Google My Bussines Ads</div>
                        </div>
                        <div className="headerTools">
                          <b>Modem Internet My Orbit 1 Unit</b>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </AccordionItemPanel>
        </AccordionItem> */}
        <AccordionItem>
          <AccordionItemHeading>
            <AccordionItemButton>
              <b>Paket Basic</b>
            </AccordionItemButton>
          </AccordionItemHeading>
          <AccordionItemPanel>
            <div>
              <div className="containerQuantum">
                <Image
                  className="quantum"
                  src={paketBasic}
                  alt="Washteria-Laundry Berkualitas"
                ></Image>
              </div>
            </div>
          </AccordionItemPanel>
        </AccordionItem>
        <AccordionItem>
          <AccordionItemHeading>
            <AccordionItemButton>
              <b>Paket 1</b>
            </AccordionItemButton>
          </AccordionItemHeading>
          <AccordionItemPanel>
            <div>
              <div className="containerQuantum">
                <Image
                  className="quantum"
                  src={paket1}
                  alt="Washteria-Laundry Berkualitas"
                ></Image>
              </div>
            </div>
          </AccordionItemPanel>
        </AccordionItem>
        <AccordionItem>
          <AccordionItemHeading>
            <AccordionItemButton>
              <b>Paket 2</b>
            </AccordionItemButton>
          </AccordionItemHeading>
          <AccordionItemPanel>
            <div>
              <div className="containerQuantum">
                <Image
                  className="quantum"
                  src={paket2}
                  alt="Washteria-Laundry Berkualitas"
                ></Image>
              </div>
            </div>
          </AccordionItemPanel>
        </AccordionItem>

        <AccordionItem>
          <AccordionItemHeading>
            <AccordionItemButton>
              <b>Paket Self Service Laundry</b>
            </AccordionItemButton>
          </AccordionItemHeading>
          <AccordionItemPanel>
            <div>
              <div className="containerQuantum">
                <Image
                  className="quantum"
                  src={paketSelfServiceLaundry}
                  alt="Washteria-Laundry Berkualitas"
                ></Image>
              </div>
            </div>
          </AccordionItemPanel>
        </AccordionItem>

        <AccordionItem>
          <AccordionItemHeading>
            <AccordionItemButton>
              <b>Paket Premium</b>
            </AccordionItemButton>
          </AccordionItemHeading>
          <AccordionItemPanel>
            <div>
              <div className="containerQuantum">
                <Image
                  className="quantum"
                  src={paketPremium}
                  alt="Washteria-Laundry Berkualitas"
                ></Image>
              </div>
            </div>
          </AccordionItemPanel>
        </AccordionItem>
      </Accordion>
      <div className="intro">Contact Washteria At</div>
      <div className="contact">
        <Link className="linkWa" href="https://wa.me/628113508338">
          <div className="logoWa">
            <Image src={LogoWa} alt="Washteria-Laundry Berkualitas" />
          </div>
          Tim Sales
        </Link>
        <Link className="linkWa" href="https://wa.me/6285189354723">
          <div className="logoWa">
            <Image src={LogoWa} alt="Washteria-Laundry Berkualitas" />
          </div>
          Tim Sales 2
        </Link>
      </div>
      <FooterBar />
    </div>
  );
};

export default ProdukKami;
