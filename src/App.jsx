import { useState } from 'react'
import './App.css'
// import Navbar from './Component/Navbar'
import Home from './Component/Home'
import { BrowserRouter, Route, Routes } from "react-router-dom";
import ProductDetails from './Component/UniversalFragrances/ProductDetails';
import DelinaEau from './Component/UniversalFragrances/DelinaEau';
import Delina from './Component/UniversalFragrances/Delina';
import Pegasuseau from './Component/UniversalFragrances/Pegasuseau';
import Orianaeau from './Component/UniversalFragrances/Orianaeau';
// import Althaireau from './Component/SignaturePerfumes/Althaireau';
import Althaireau from './Component/SignaturePerfumes/Althaireau';
import Carlisleeau from './Component/SignaturePerfumes/Carlisleeau';
import Greenley from './Component/SignaturePerfumes/Greenley';
import Herod from './Component/SignaturePerfumes/Herod';
import Colognearabic from './Component/UnisexPerfume/Colognearabic';
import Colognegripped from './Component/UnisexPerfume/Colognegripped';
import Colognesapphire from './Component/UnisexPerfume/Colognesapphire';
import Colognetotheraces from './Component/UnisexPerfume/Colognetotheraces';
import Contactus from './Pages/Contactus';
import Aboutus from './Pages/Aboutus';
import Faqs from './Pages/Faqs';
import Privacypolicy from './Pages/Privacypolicy';
import Shippingpolicy from './Pages/Shippingpolicy';
import Termsconditions from './Pages/Termsconditions';
import Signatureperfumes from './Component/Collection/Signatureperfumes';
import Unisexperfume from './Component/Collection/Unisexperfume';
import Mensfragrances from './Component/Collection/Mensfragrances';
import Universalfragrances from './Component/Collection/Universalfragrances';
import Blogpage from './Component/Blog/Blogpage';
import Articlepage from './Component/Blog/Articlepage';
import Loginpage from './Component/Users/Loginpage';
import Forgotpassword from './Component/Users/Forgotpassword';
import Createaccount from './Component/Users/Createaccount';
import Wishlist from './Component/Users/Wishlist';
import Compare from './Component/Users/Compare';
import ProductPage from './Component/ProductPage';
import Velvet from './Component/Velvet';
import RoyalMusk from './Component/RoyalMusk';
import NuitIntense from './Component/NuitIntense';
import { Layout } from 'lucide-react';
import FusionAqua from './Component/FusionAqua';
import FleurEauDe from './Component/FleurEauDe';
import VikingSpicy from './Component/VikingSpicy';
import SilverMountain from './Component/SilverMountain';
import ValayaEau from './Component/ValayaEau';
import Millesimemperial from './Component/Millesimemperial';
import AventusWoody from './Component/AventusWoody';
import Absoluaventus from './Component/Absoluaventus';
import Perfumediaries from './Component/Perfumediaries';
import Sentimental from './Component/Sentimental';
import Scentscribe from './Component/Scentscribe';
import Scentedhaven from './Component/Scentedhaven';
import Hover from './Component/Hover';


function App() {

  return (
    <>
      <BrowserRouter>

        <Routes>
          <Route>

            <Route path="/" element={<Home />} />
            <Route path="/product-details" element={<ProductDetails />} />
            <Route path="/delina" element={<Delina />} />
            <Route path="/delinaeau" element={<DelinaEau />} />
            <Route path="/pegasuseau" element={<Pegasuseau />} />
            <Route path="/orianaeau" element={<Orianaeau />} />
            <Route path="/althaireau" element={<Althaireau />} />
            <Route path="/carlisleeau" element={<Carlisleeau />} />
            <Route path="/greenley" element={<Greenley />} />
            <Route path="/herod" element={<Herod />} />
            <Route path="/colognearabic" element={<Colognearabic />} />
            <Route path="/colognegripped" element={<Colognegripped />} />
            <Route path="/colognesapphire" element={<Colognesapphire />} />
            <Route path="/colognetotheraces" element={<Colognetotheraces />} />
            <Route path="/contactus" element={<Contactus />} />
            <Route path="/aboutus" element={<Aboutus />} />
            <Route path="/faqs" element={<Faqs />} />
            <Route path="/privacypolicy" element={<Privacypolicy />} />
            <Route path="/shippingpolicy" element={<Shippingpolicy />} />
            <Route path="/termsconditions" element={<Termsconditions />} />
            <Route path="/signatureperfumes" element={<Signatureperfumes />} />
            <Route path="/unisexperfume" element={<Unisexperfume />} />
            <Route path="/mensfragrances" element={<Mensfragrances />} />
            <Route path="/universalfragrances" element={<Universalfragrances />} />
            <Route path="/blogpage" element={<Blogpage />} />
            <Route path="/articlepage" element={<Articlepage />} />
            <Route path="/loginpage" element={<Loginpage />} />
            <Route path="/forgotpassword" element={<Forgotpassword />} />
            <Route path="/createaccount" element={<Createaccount />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/compare" element={<Compare />} />
            <Route path="/productpage" element={<ProductPage />} />
            <Route path="/velvet" element={<Velvet />} />
            <Route path="/royalmusk" element={<RoyalMusk />} />
            <Route path="/nuitintense" element={<NuitIntense />} />
            <Route path="/fusionaqua" element={<FusionAqua />} />
            <Route path="/fleureaude" element={<FleurEauDe />} />
            <Route path="/vikingspicy" element={<VikingSpicy />} />
            <Route path="/silvermountain" element={<SilverMountain />} />
            <Route path="/valayaeau" element={<ValayaEau />} />
            <Route path="/millesimemperial" element={<Millesimemperial />} />
            <Route path="/aventuswoody" element={<AventusWoody />} />
            <Route path="/absoluaventus" element={<Absoluaventus />} />
            <Route path="/perfumediaries" element={<Perfumediaries />} />
            <Route path="/sentimental" element={<Sentimental />} />
            <Route path="/scentscribe" element={<Scentscribe />} />
            <Route path="/scentedhaven" element={<Scentedhaven />} />
            <Route path="/hover" element={<Hover />} />

          </Route>
        </Routes>


      </BrowserRouter>



    </>
  )
}

export default App
