import Product from './components/Product'
import Home from './components/task2/Home'
import Contacts from './components/task2/Contacts'
import Products2 from './components/task2/Products2'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
function App() {

  return (
    <>
    <BrowserRouter>
    <Routes>
     {/* <Product/> */}
     <Route index element={<Home />} />
        <Route path="products" element={<Products2 />} />
        <Route path="contacts" element={<Contacts />} />
     </Routes>
     </BrowserRouter>
    </>
  )
}

export default App
