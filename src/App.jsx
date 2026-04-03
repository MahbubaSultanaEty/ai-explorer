import { useState } from 'react'
import './App.css'
import Navbar from './Components/Navbar/Navbar'
import Banner from './Components/Banner/Banner'
import Footer from './Components/Footer/Footer'
import Models from './Components/Models/Models'
import Cart from './Components/Cart/Cart'

const getModel = async () => {
  const res = await fetch("/public/aimodels.json");
  return res.json()
}

const modelPromise = getModel();
console.log(modelPromise);


function App() {
  const [activeTab, setActiveTab] = useState("Model");
  const [cart, setCart] = useState([]);
console.log(cart);

  return (
    <>
      <Navbar></Navbar>
      <Banner></Banner>
    {/* name of each tab group should be unique */}
<div className="tabs tabs-box justify-center">
        <input type="radio" name="my_tabs_1" className="tab rounded-3xl w-40 " aria-label="Model"
          defaultChecked
  onClick={()=> setActiveTab("Model")}      />
        <input type="radio" name="my_tabs_1" className="tab rounded-3xl w-40" aria-label={`Cart (${cart.length})`}
  onClick={()=> setActiveTab("Cart")}      />
</div>
      
      {activeTab === "Model" ? <Models cart={cart} setCart={setCart} modelPromise={modelPromise}></Models > : <Cart setCart={setCart} cart={cart}></Cart>}
      <Footer></Footer>
    </>
  )
}

export default App
