import Footer from './components/Footer';
import Header from './components/Header';
import Hero from './components/Hero';
import SectionContainer from './components/Layout/SectionContainer';
import NameGenerator from './components/NameGenerator/NameGenerator';
import StatsStrip from './components/StatsStrip';
import SymbolsSection from './components/Symbols/SymbolsSection';

import statsConfig from './config/statsConfig';

function App() {
  return (
    <div className='bg-light min-vh-100 d-flex flex-column'>
      <Header />
      <main>
        <Hero />
        <StatsStrip stats={statsConfig} />

        <SectionContainer>
          <NameGenerator />
        </SectionContainer>

        <SectionContainer>
          <SymbolsSection />
        </SectionContainer>
      </main>
      <Footer />
    </div>
  );
}

export default App;
