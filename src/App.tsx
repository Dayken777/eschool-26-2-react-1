import BookOrder from './components/BookOrder/BookOrder';
import EscapePlaces from './components/EscapePlaces/EscapePlaces';
import CardsControlled from './components/Filter/CardsControlled';
import CardsUncontrolled from './components/Filter/CardsUncontrolled';
import Header from './components/Header/Header';
import Quotes from './components/Quotes/Quotes';
import Timer from './components/Timer/Timer';
import Footer from './components/Footer/Footer';
import GreetingSection from './components/Greeting/GreetingSection';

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
        <Quotes />
      </main>
      <Footer />
    </>
  );
}
