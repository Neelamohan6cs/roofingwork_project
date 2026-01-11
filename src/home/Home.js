import Header from './Header';

import Banner from './Banner';
import Demo from './Demo';
import Services from './Services';
import Contact from './Contact';
import About from './About';
import Feedback from './Feedback';
import Footer from './Footer';
export default function Home() {
    return (
        <div>
            <Header/>
            <Banner/>
            <Services/>
            
            <About/>
            <Demo/>
            <Feedback/>
            <Contact/>
            <Footer/>
            
 
        </div>
        
    );
}