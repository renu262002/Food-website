
import './App.css';

import {BrowserRouter, Route,Routes,Navigate} from 'react-router-dom';
import Header from './Header.js';
import Adminpage from './Adminpage.js';
import Signupage from './Signupage.js';
import LoginPage from './LoginPage.js';
import AddtoCartpage from './AddtoCartpage.js'
import OrderListPage from './OrderListPage.js';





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
        
         <Route 
          path="/orderlist" 
          element={token ? <OrderListPage /> : <Navigate to="/loginpages" />} 
        />
       

      
    </Routes>
    
    </BrowserRouter>
  
      
    </div>
  );
}


export default App;
