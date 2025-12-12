import logo from './logo.svg';
import './App.css';
import FormHandling from './FormHandling';
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom';
import Greeting from './Greeting';
import Counter from './Counter';

function App() {
  return (
    <div className="App">
      <BrowserRouter>
      <Routes>
        <Route path='/' element={<FormHandling/>}/>
          <Route path='/message' element={<Greeting/>}/>
          <Route path='/count' element={<Counter/>}/>
      </Routes>
      </BrowserRouter>
     
    </div>
  );
}

export default App;
