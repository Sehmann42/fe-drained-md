
import PageRouter from './assets/components/router/PageRouter'
import { BrowserRouter } from 'react-router-dom'

import { useEffect } from 'react';
import Overlay from './assets/components/overlay/Overlay';

/**
 * Root component.
 * Sets up the BrowserRouter (using VITE_BASE as basename so the app also works
 * in a sub-path, e.g. on GitHub Pages) and wraps all pages in the global
 * Overlay, which provides the card preview and status popups.
 */
function App() {
  return (
    <BrowserRouter basename={import.meta.env.VITE_BASE} >
      <Overlay>
        <PageRouter />
      </Overlay>
    </BrowserRouter>
  )
}

export default App