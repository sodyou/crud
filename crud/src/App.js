import React from 'react';
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Home from './crud/Home';
import Create from './crud/Create'
import Update from './crud/Update';
import Read from './crud/Read';


function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}></Route>
          <Route path='/Create' element={<Create/>}></Route>
          <Route path='/Update/:id' element={<Update/>}></Route>
          <Route path='/read/:id' element={<Read/>}></Route>
        </Routes>
      </BrowserRouter>
      
    </div>
  );
}

export default App;
