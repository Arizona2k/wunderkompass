import {createRoot} from 'react-dom/client';
import EarthExplorer from '../app/earth-explorer';
import LearningBoundary from '../app/learning-boundary';
import '../app/globals.css';
import {ersatzSchriftenLaden} from '../app/kern/ersatz-schriften';
// Vor dem ersten Zeichnen, damit Firefox schon mit der Ersatzschrift zeichnet (siehe dort).
ersatzSchriftenLaden();
// Letztes Auffangnetz: Scheitert irgendwo ein Teil ohne eigene Fehlergrenze (z. B. ein nachgeladener Programmteil
// ohne Netz), sieht das Kind einen Hinweis mit „Seite neu laden“ statt einer weißen Seite.
createRoot(document.getElementById('root')!).render(<LearningBoundary name="WunderKompass"><EarthExplorer/></LearningBoundary>);
