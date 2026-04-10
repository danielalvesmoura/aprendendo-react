import logo from './logo.svg';
import './App.css';
import Home from './pages/home/home.jsx'
import Form from './pages/form/form.jsx'
import {BrowserRouter, Routes, Route} from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/form' element={<Form />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
