import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Loading from './Components/Loading';
import Main from './Components/Main';
import Students from './Components/Students';
import Teacher from './Components/Teacher';
import Mana from './Components/Mana'; 

function App() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path='/' element={<Loading />} />
        <Route path='/Main' element={<Main />} />
        <Route path='/Students' element={<Students />} />
        <Route path='/Teacher' element={<Teacher />} />
        <Route path='/Mana' element={<Mana />} />
      </Routes>
    </AnimatePresence>
  );
}

export default App;
