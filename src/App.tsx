import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import GreetingSection from './components/Greeting/GreetingSection';
import EscapePlaces from './components/EscapePlaces/EscapePlaces';
import BookOrder from './components/BookOrder/BookOrder';
import CardsControlled from './components/Filter/CardsControlled';
import CardsUncontrolled from './components/Filter/CardsUncontrolled';
import Timer from './components/Timer/Timer';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <GreetingSection />
        <EscapePlaces />
        <BookOrder />
        <CardsControlled />
        <CardsUncontrolled />
        <Timer />
      </main>
      <Footer />
    </>
  );
}
