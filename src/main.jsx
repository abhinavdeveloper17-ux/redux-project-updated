
import { createRoot } from 'react-dom/client'

import App from './App.jsx'
import { Provider } from 'react-redux'
import store from './redux/store.js'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Cart from './Components/Cart.jsx'

createRoot(document.getElementById('root')).render(

<BrowserRouter>
<Provider store={store}>
        <Routes>
                <Route path='/' element={<App/>} />
                <Route path='/cart' element={<Cart/>}/>
        </Routes>
    
</Provider>
</BrowserRouter>

)
