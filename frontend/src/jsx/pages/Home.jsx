// Charge les logements depuis l’API et affiche une carte par logement. useState mémorise les données et l’état du chargement.

import { useEffect, useState } from 'react'
import Banner from '../components/Banner.jsx'
import Card from '../components/Card.jsx'
import bannerImage from '../../assets/home-banner.jpg'
import '../../css/pages/Home.css'

const propertiesUrl = 'http://localhost:8080/api/properties'

export default function Home() {
    // Au premier affichage, la liste est vide. setProperties mémorise les logements et déclenche un nouvel affichage.
    const [properties, setProperties] = useState([])
    // Cet état distingue le chargement, la réussite et l’erreur. Il sert à choisir le message à afficher.
    const [status, setStatus] = useState('loading')

    // Le tableau de dépendances vide déclenche la récupération au montage.
    // React lance cet effet après l’affichage initial. Le tableau [] indique que l’effet ne dépend d’aucune valeur qui change au fil des rendus.
    useEffect(() => {
        // La fonction async permet d’attendre la réponse du serveur puis la lecture du JSON avec await.
        async function fetchProperties() {
            try {
                const response = await fetch(propertiesUrl)

                // fetch peut recevoir une réponse HTTP en erreur sans passer dans catch. On vérifie donc response.ok.
                if (!response.ok) {
                    setStatus('error')
                    return
                }

                // response.json() lit le corps de la réponse et le transforme en données JavaScript.
                setProperties(await response.json())
                setStatus('ready')
            // Une panne réseau ou un JSON illisible fait passer ici.
            } catch {
                setStatus('error')
            }
        }

        void fetchProperties()
    }, [])

    return (
        <main className="home">
            <Banner className="home-banner" image={bannerImage}>
                <h1>Chez vous, partout et ailleurs</h1>
            </Banner>

            {/* Avec &&, React affiche le paragraphe seulement quand la condition est vraie. */}
            {status === 'loading' && <p>Chargement des logements…</p>}
            {status === 'error' && <p>Impossible de charger les logements.</p>}

            <section className="home-grid" aria-label="Logements disponibles">
                {/* map crée une carte par logement. La clé id permet à React de reconnaître chaque carte. */}
                {properties.map((property) => (
                    <Card key={property.id} id={property.id} cover={property.cover} title={property.title} />
                ))}
            </section>
        </main>
    )
}
