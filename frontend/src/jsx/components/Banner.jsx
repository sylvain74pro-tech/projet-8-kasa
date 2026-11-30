// Affiche la photo décorative fournie par la page et superpose le contenu transmis par children.

import '../../css/components/Banner.css'

export default function Banner({ image, className = '', children }) {
    // image et className sont des props fournies par la page. children contient le titre quand la page en fournit un.
    return (
        <div className={('kasa-banner ' + className).trim()}>
            {/* src reçoit l’image importée par la page. alt est vide car la photo est décorative. */}
            <img className="kasa-banner-image" src={image} alt="" />
            {children}
        </div>
    )
}
