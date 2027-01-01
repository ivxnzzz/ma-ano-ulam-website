import { createBrowserRouter } from 'react-router'
import App from './App'
import About from './pages/About'
import Contribute from './pages/Contribute'
import Home from './pages/Home'
import Ingredient from './pages/Ingredient'
import Ingredients from './pages/Ingredients'
import NotFound from './pages/NotFound'
import Recipe from './pages/Recipe'
import Recipes from './pages/Recipes'

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/recipes', element: <Recipes /> },
      { path: '/recipes/:slug', element: <Recipe /> },
      { path: '/ingredients', element: <Ingredients /> },
      { path: '/ingredients/:slug', element: <Ingredient /> },
      { path: '/about', element: <About /> },
      { path: '/contribute', element: <Contribute /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])
