
import './App.css';

import {BrowserRouter, Route,Routes,Navigate} from 'react-router-dom';
import Header from './Header.js';
import Adminpage from './Adminpage.js';
import Signupage from './Signupage.js';
import LoginPage from './LoginPage.js';
import AddtoCartpage from './AddtoCartpage.js'
import OrderListPage from './OrderListPage.js';
import LoginPgae from './LoginPgae.js';
import Signpage from './Signpage.js';
import Swarthi from './Swarthi.js';
import Kairalogin from './Kairalogin.js';
import KaiaraCardpage from './KaiaraCardpage.js';




function App() {
    const token = localStorage.getItem("token");
  return (
    <div className="App">
    <BrowserRouter>
    <Routes>
      <Route path="/header" element={<Header/>}/>
       <Route path="/adminpage" element={<Adminpage/>}/>
        <Route path="/signupage" element={<Signupage/>}/>
         <Route path="/loginpages" element={<LoginPage/>}/>
          <Route path="/addtocart" element={<AddtoCartpage/>}/>
           <Route path="/swathi" element={<Swarthi/>}/>
           <Route path="/kaira-login" element={<Kairalogin/>}/>
         <Route 
          path="/orderlist" 
          element={token ? <OrderListPage /> : <Navigate to="/loginpages" />} 
        />
          <Route path="/log" element={<LoginPgae/>}/>
           <Route path="/sig" element={<Signpage/>}/>
           <Route path="/KaiaraCardpage" element={<KaiaraCardpage/>}/>
        
       

      
    </Routes>
    
    </BrowserRouter>
  
      
    </div>
  );
}


export default App;
