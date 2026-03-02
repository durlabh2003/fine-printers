import { Hero } from '../components/Hero';
import { Services } from '../components/Services';
import { About } from '../components/About';
import { Portfolio } from '../components/Portfolio';
import { Blog } from '../components/Blog';
import { Contact } from '../components/Contact';

export function Home() {
    return (
        <main>
            <Hero />
            <Services />
            <About />
            <Portfolio />
            <Blog />
            <Contact />
        </main>
    );
}
