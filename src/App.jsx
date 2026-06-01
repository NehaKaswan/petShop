import { BrowserRouter, Routes, Route } from "react-router-dom"
import React from 'react'
import Layout from "./pages/Layout"
import Index from './pages/Index'
import About from "./components/About"
import Adoption from "./components/Adoption"
import AdoptedDogs from "./components/Adopted"
import Contact from "./components/Contact"
import Adminlogin from "./components/Adminlogin"
import Adminlayout from "./Admin/Adminlayout"
import ViewCategory from "./Admin/Viewcategory"
import Category from "./Admin/Addcategory"
import Doglist from "./Admin/Adddoglist"
import Viewdoglist from "./Admin/Viewdoglist"
import ViewContact from "./Admin/Viewcontact"

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Index />} />
            <Route path="about" element={<About />} />
            <Route path="contact" element={<Contact/>}></Route>
            <Route path="adoption" element={<Adoption/>}></Route>
             <Route path="adopteddogs" element={<AdoptedDogs/>}></Route>
            <Route path="adminlogin" element={<Adminlogin />} />

            {/* ✅ Nested Admin Routes */}
            <Route path="admin" element={<Adminlayout />}>
              <Route path="addcategory" element={<Category />} />
              <Route path="viewcategory" element={<ViewCategory />} />
              <Route path="adddoglist" element={<Doglist />} />
              <Route path="viewdog" element={<Viewdoglist />} />
              <Route path="viewcontact" element={<ViewContact/>}></Route>
            </Route>

          </Route>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default App
