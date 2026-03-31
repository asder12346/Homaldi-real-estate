import Hero from '../components/Hero';
import About from '../components/About';
import Services from '../components/Services';
import Properties from '../components/Properties';
import Stats from '../components/Stats';
import Team from '../components/Team';
import Contact from '../components/Contact';

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Services />
      <Properties limit={6} />
      <Stats />
      <Team />
      <Contact />
    </main>
  );
}
