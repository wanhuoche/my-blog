import Articles from '../pages/Articles'
import App from '../App'
import Home from '../pages/Home'
import AboutUs from '../pages/AboutUs'
import NotFound from "../pages/NotFound";
import { createBrowserRouter } from 'react-router-dom'


const router = createBrowserRouter([
    {
        path:'/',
        element: <App />,
        children: [
            {
                index: true,    // 默认子路由
                element: <Home />
            },
            {
                path:'Articles',
                element: <Articles />
            },
            {
                path:'AboutUs',
                element: <AboutUs />
            },
        ]
    },
    {
        path:'*',
        element:<NotFound />
    }
])

export default router