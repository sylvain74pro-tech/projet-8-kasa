// Les tests lisent aria-expanded sur le bouton pour vérifier si le panneau est ouvert ou fermé.

import { render, screen, fireEvent } from '@testing-library/react'
import Collapse from '../src/jsx/components/Collapse.jsx'

// Avant tout clic, la valeur false indique que le panneau est fermé.
test('Le panneau est fermé par défaut', () => {
    render(
        <Collapse title="Description">
            Mon appartement
        </Collapse>
    )

    const bouton = screen.getByRole('button')

    expect(bouton).toHaveAttribute('aria-expanded', 'false')
})

// fireEvent.click simule un clic sur le bouton. La valeur true indique que le panneau est ouvert.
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

// Le premier clic ouvre le panneau et le second le referme. La valeur doit revenir à false.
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