import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router'
import Card from './Card.jsx'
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