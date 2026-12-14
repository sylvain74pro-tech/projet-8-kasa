import { render, screen, fireEvent } from '@testing-library/react'
import Collapse from './Collapse.jsx'

test('Le panneau est fermé par défaut', () => {
    render(
        <Collapse title="Description">
            Mon appartement
        </Collapse>
    )

    const bouton = screen.getByRole('button')

    expect(bouton).toHaveAttribute('aria-expanded', 'false')
})

test('Le panneau s’ouvre au clic', () => {
    render(
        <Collapse title="Description">
            Mon appartement
        </Collapse>
    )

    const bouton = screen.getByRole('button')

    fireEvent.click(bouton)

    expect(bouton).toHaveAttribute('aria-expanded', 'true')
})

test('Le panneau se ferme au deuxième clic', () => {
    render(
        <Collapse title="Description">
            Mon appartement
        </Collapse>
    )

    const bouton = screen.getByRole('button')

    fireEvent.click(bouton)
    fireEvent.click(bouton)

    expect(bouton).toHaveAttribute('aria-expanded', 'false')
})