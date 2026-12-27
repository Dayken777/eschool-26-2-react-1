import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import GreetingSection from './components/Greeting/GreetingSection';
import EscapePlaces from './components/EscapePlaces/EscapePlaces';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <GreetingSection />
        <EscapePlaces />
      </main>
      <Footer />
    </>
  );
}
