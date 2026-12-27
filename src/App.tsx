import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import GreetingSection from './components/Greeting/GreetingSection';

export default function App() {
  return (
    <>
      <Header />
      <main>
        <GreetingSection />
      </main>
      <Footer />
    </>
  );
}
