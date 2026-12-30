// Lit l’identifiant dans l’URL et le transmet à la fiche du logement.

import { useParams } from 'react-router'
import LogementDetails from './LogementDetails.jsx'
import '../../css/pages/Logement.css'

export default function Logement() {
    // useParams récupère la valeur qui remplace :id dans la route /logement/:id.
    const { id } = useParams()
    // La clé réinitialise la fiche et sa galerie quand on change de logement.
    return <LogementDetails key={id} id={id} />
}
