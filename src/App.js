import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Index from './components/Index';
import Details from './components/Detail';

function App() {
  return (
    <Router>
      <Routes>
        <Route exact path="/" element={<Index/>} />
        <Route exact path="/details/:id" element={<Details/>} />
      </Routes>
    </Router>
  );
}

export default App;
