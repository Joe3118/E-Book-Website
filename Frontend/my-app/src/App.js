
import { Homepage } from './components/Homepage';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import  Library  from './components/Library';
import { Categories } from './components/Categories';
import Login from './components/Login';
import Mybooks from './components/Mybooks';
import  Signup  from './components/Signup';


function App() {
  return (
   <BrowserRouter>
      <Routes>
        <Route path="/" element={<Homepage/>}/>
        <Route path="/library" element={<Library/>}/>
        <Route path="/categories" element={<Categories/>}/>
        <Route path="/my-books" element={<Mybooks/>}/>
        <Route path="/login" element={<Login/>}/>
        <Route path="/sign-up" element={<Signup/>}/>
      </Routes>

   </BrowserRouter>
  );
}

export default App;
