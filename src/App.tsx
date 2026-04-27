import { Header } from './components/Header/Header';
import { Hero } from './components/Hero/Hero';
import { Services } from './components/Services/Services';
import { NeedSelector } from './components/NeedSelector/NeedSelector';
import { Benefits } from './components/Benefits/Benefits';
import { Experience } from './components/Experience/Experience';
import { OurSpace } from './components/OurSpace/OurSpace';
import { Journey } from './components/Journey/Journey';
import { Booking } from './components/Booking/Booking';
import { ContactForm } from './components/ContactForm/ContactForm';
import { Location } from './components/Location/Location';
import { Footer } from './components/Footer/Footer';
import './styles/global.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        <Hero />
        <Services />
        <NeedSelector />
        <Benefits />
        <Experience />
        <OurSpace />
        <Journey />
        <Booking />
        <ContactForm />
        <Location />
      </main>
      <Footer />
    </div>
  );
}

export default App;
