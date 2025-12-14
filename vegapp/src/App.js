
import './App.css';
import Header from './Header/Header';
import Home from './Home/Home';

import Footer from './Footer/Footer';

import {Routes,Route} from 'react-router-dom';
import About from './About/About';
import Contact from './Contact/Contact';

function App() {
  return (
    <>
    <Header/>
    <Routes>
    <Route path='/'element={ <Home/>} />
    <Route path='/About'element={<About />} />
    <Route path='/Contact'element={<Contact/>}/>
    {/* <About/> */}
    </Routes>
    
    <Footer/>
    </>
  );
}

export default App;
