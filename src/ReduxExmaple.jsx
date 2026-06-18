import React from 'react';
import HeaderN from './HeaderN.jsx';
import ItemCard from './ItemCard.jsx';
import { BrowserRouter, Route,Routes } from 'react-router';
import Cartlist from './Cartlist.jsx';
const ReduxExmaple = () => {
  return (
    <div>  
      <BrowserRouter>
<HeaderN/>
<Routes>
  <Route path='/' element={<ItemCard/>
}></Route>
  <Route path='/cart' element={<Cartlist/>
}></Route>

</Routes>
</BrowserRouter>
    </div>
  )
}

export default ReduxExmaple