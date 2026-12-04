import Intro from '@/components/Intro';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Stats from '@/components/Stats';
import About from '@/components/About';
import Technologies from '@/components/Technologies';
import Events from '@/components/Events';
import PastEvents from '@/components/PastEvents';
import Gallery from '@/components/Gallery';
import Chapters from '@/components/Chapters';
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
        <PastEvents />
        <Gallery />
        <Chapters />
        <GetInvolved />
      </main>
      <Footer />
    </>
  );
}
