// Affiche Header et Footer autour de la page enfant, qui prend la place de Outlet.

import { Outlet } from 'react-router'
import Header from './Header.jsx'
import Footer from './Footer.jsx'
import '../../css/components/Layout.css'

export default function Layout() {
  return (
    <>
      <Header />

      {/* React Router insère ici la page qui correspond à l’URL. */}
      <Outlet />

      <Footer />
    </>
  )
}
