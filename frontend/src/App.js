import logo from './logo.svg';
import './App.css';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Signup from './Components/signup';
import Login from './Components/login';
import Blog from './Components/bloglist';
import AddBlog from './Components/addblog';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="/blogs" element={<Blog />} />
        <Route path="/addblog" element={<AddBlog />} />
      </Routes>
    </Router>
  );
}

export default App;
