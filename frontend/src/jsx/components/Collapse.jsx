// useState mémorise si le panneau est ouvert. useId relie le bouton et le panneau. inert rend le panneau fermé inactif.

import { useId, useState } from 'react'
import '../../css/components/Collapse.css'

export default function Collapse({ title, children }) {
    // false ferme le panneau au départ. Quand setIsOpen change cette valeur, React met le panneau à jour.
    // Le clic suffit à changer isOpen. Le CSS réagit ensuite à aria-expanded et à is-open.
    const [isOpen, setIsOpen] = useState(false)
    // useId crée un identifiant propre à ce panneau. aria-controls utilise le même identifiant pour relier le bouton au panneau.
    const panelId = useId()

    return (
        <div className="collapse">
            {/* Le clic inverse l’état précédent avec !open. aria-expanded annonce si le panneau est ouvert. */}
            <h2>
                <button type="button" aria-expanded={isOpen} aria-controls={panelId}
                    onClick={() => setIsOpen((open) => !open)}>
                    {title}
                    <span className="collapse-chevron" aria-hidden="true" />
                </button>
            </h2>
            {/* La classe is-open lance l’ouverture visuelle. inert empêche d’interagir avec le contenu quand le panneau est fermé. */}
            <div id={panelId} className={isOpen ? 'collapse-panel is-open' : 'collapse-panel'} inert={!isOpen}>
                <div className="collapse-content">
                    {/* children contient ce que la page place entre <Collapse> et </Collapse>, par exemple un texte ou une liste. */}
                    <div className="collapse-motion">{children}</div>
                </div>
            </div>
        </div>
    )
}
