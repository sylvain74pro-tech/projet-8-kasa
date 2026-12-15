// MemoryRouter permet de tester le lien de la carte sans ouvrir le site dans un navigateur.

import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import Card from '../src/jsx/components/Card.jsx'

// Vérifie que la carte affiche le titre reçu dans la prop title.
test('Affiche le titre du logement', () => {
    render(
        <MemoryRouter>
            <Card
                id="123"
                cover="image.jpg"
                title="Appartement cosy"
            />
        </MemoryRouter>
    )

    expect(screen.getByText('Appartement cosy')).toBeInTheDocument()
})

// Vérifie que la prop cover fournit l’adresse de l’image dans son attribut src.
test('Affiche la bonne image du logement', () => {
    render(
        <MemoryRouter>
            <Card
                id="123"
                cover="image.jpg"
                title="Appartement cosy"
            />
        </MemoryRouter>
    )

    const image = screen.getByRole('img')

    expect(image).toHaveAttribute('src', 'image.jpg')
})

// Vérifie que le titre du logement sert aussi de texte alternatif à la photo.
test('Affiche le bon texte alternatif', () => {
    render(
        <MemoryRouter>
            <Card
                id="123"
                cover="image.jpg"
                title="Appartement cosy"
            />
        </MemoryRouter>
    )

    const image = screen.getByRole('img')

    expect(image).toHaveAttribute('alt', 'Appartement cosy')
})

// Vérifie que l’identifiant 123 est bien repris dans le lien vers la fiche.
test('Affiche le bon lien vers le logement', () => {
    render(
        <MemoryRouter>
            <Card
                id="123"
                cover="image.jpg"
                title="Appartement cosy"
            />
        </MemoryRouter>
    )

    const lien = screen.getByRole('link')

    expect(lien).toHaveAttribute('href', '/logement/123')
})

// Sans la prop title, la carte conserve un titre h2 vide.
test('Affiche une carte sans titre', () => {
    render(
        <MemoryRouter>
            <Card
                id="123"
                cover="image.jpg"
            />
        </MemoryRouter>
    )

    const titre = screen.getByRole('heading')

    expect(titre).toBeEmptyDOMElement()
})