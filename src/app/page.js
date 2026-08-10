import Image from "next/image";
import Link from "next/link";
import HeroVideo from "@/components/hero-video";
import Navbar from "@/components/navbar";
import LowerSection from "@/components/lower-section";
import PlatformComp from "@/components/platform-comp";
import Patient from "@/components/patient";
import Comprehensive from "@/components/comprehensive";
import CallToAction from "@/components/call-to-action";
import ImplementationProcess from "@/components/implementation-proccess";
import Contact from "@/components/contact";
import MajorClients from "@/components/majorclient";
import Media from "@/components/media";
import Footer from "@/components/footer";



export default function Home() {
  return (
    <>
   <Navbar></Navbar>
   <HeroVideo></HeroVideo>
   <LowerSection></LowerSection>
   <PlatformComp id="pt" ></PlatformComp>
   <Patient></Patient>
   <Comprehensive id='dashboards'></Comprehensive>
   <CallToAction></CallToAction>
   <ImplementationProcess id="process"></ImplementationProcess>
   <Contact id="contact"></Contact>
   <MajorClients id="clients"></MajorClients>
   <Media id="media"></Media>
   <Footer></Footer>
  </>
  );
}
