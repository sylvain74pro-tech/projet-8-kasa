// Lit about.json et crée un panneau Collapse par entrée avec map. Chaque id sert de clé stable à React.

import Banner from '../components/Banner.jsx'
import Collapse from '../components/Collapse.jsx'
import sections from '../data/about.json'
import bannerImage from '../../assets/about-banner.jpg'
import '../../css/pages/About.css'

export default function About() {
    return (
        <main className="about">
            {/* Le CSS masque le titre à l’écran et le laisse accessible aux lecteurs d’écran. */}
            <h1 className="about-title">À propos</h1>
            {/* La page transmet sa photo sans ajouter de contenu à l’intérieur de Banner. */}
            <Banner image={bannerImage} />
            <div className="about-collapses">
                {/* Les entrées d’about.json fournissent le titre et le texte de chaque panneau. La clé vient du champ id. */}
                {sections.map(({ id, title, text }) => (
                    <Collapse key={id} title={title}>
                        <p>{text}</p>
                    </Collapse>
                ))}
            </div>
        </main>
    )
}
