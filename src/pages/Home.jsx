import Preloader from '../components/Preloader/Preloader';
import ScrollProgress from '../components/ScrollProgress';
import Nav from '../components/Nav/Nav';
import Footer from '../components/Footer/Footer';
import Marquee from '../components/Marquee/Marquee';
import ErrorBoundary from '../components/ErrorBoundary';
import Hero from '../sections/Hero/Hero';
import Work from '../sections/Work/Work';
import Skills from '../sections/Skills/Skills';
import Experience from '../sections/Experience/Experience';
import Contact from '../sections/Contact/Contact';

export default function Home({ onIntroDone }) {
  return (
    <>
      <Preloader onDone={onIntroDone} />
      <ScrollProgress />
      <Nav />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Marquee />
        <ErrorBoundary name="Work">
          <Work />
        </ErrorBoundary>
        <ErrorBoundary name="Skills">
          <Skills />
        </ErrorBoundary>
        <ErrorBoundary name="Experience">
          <Experience />
        </ErrorBoundary>
        <ErrorBoundary name="Contact">
          <Contact />
        </ErrorBoundary>
      </main>
      <Footer />
    </>
  );
}
