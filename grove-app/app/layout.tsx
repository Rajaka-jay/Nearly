import './globals.css';
import './living-garden.css';
import './garden-life.css';
import './seasons.css';
export const metadata={title:'Couple Grove · Nearly',description:'A quiet garden for the two of you.'};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Instrument+Serif&family=Nunito:wght@400;500;600;700;800&family=Quicksand:wght@400;500;600;700&display=swap"/></head><body>{children}</body></html>}

