import {createRoot} from 'react-dom/client';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import {MotionConfig} from 'framer-motion';
import Layout from './components/Layout';
import Home from './pages/Home';
import Contact from './pages/Contact';
import {About,Services,Projects,Detail} from './pages/Pages';
import './styles/index.css';
createRoot(document.getElementById('root')).render(<MotionConfig reducedMotion="user"><BrowserRouter><Layout><Routes>
<Route path="/" element={<Home/>}/><Route path="/about" element={<About/>}/><Route path="/services" element={<Services/>}/>
<Route path="/projects" element={<Projects/>}/><Route path="/projects/:id" element={<Detail/>}/><Route path="/contact" element={<Contact/>}/>
<Route path="*" element={<Home/>}/></Routes></Layout></BrowserRouter></MotionConfig>);
