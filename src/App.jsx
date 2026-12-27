import Cta from "./components/Cta"
import Header from "./components/Header"
import Hero from "./components/Hero"
import SearchBar from "./components/SearchBar"
import Trips from "./components/Trips"
import Why from "./components/Why"
import Footer from "./components/Footer"

const App = () => {
  return (
    <div className="wrap">
      <h1>سفريات النيل</h1>
      <Header />
      <Hero />
      <SearchBar />
      <Trips />
      <Why />
      <Cta />
      <Footer />
    </div>
  )
}

export default App