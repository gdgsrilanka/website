import Intro from '@/components/Intro';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import About from '@/components/About';
import Technologies from '@/components/Technologies';
import Events, { JoinCommunity } from '@/components/Events';
import Gallery from '@/components/Gallery';
import Chapters from '@/components/Chapters';
import Team from '@/components/Team';
import Partners from '@/components/Partners';
import GetInvolved from '@/components/GetInvolved';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Intro />
      <Nav />
      <main>
        <Hero />
        <Stats />
        <About />
        <Technologies />
        <Events />
        <JoinCommunity />
        <Gallery />
        <Chapters />
        <Team />
        <Partners />
        <GetInvolved />
      </main>
      <Footer />
    </>
  );
}
