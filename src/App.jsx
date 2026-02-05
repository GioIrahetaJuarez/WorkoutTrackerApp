import Home from './view/Home';
import Stats from './view/Stats';
import SettingsPage from './view/SettingsPage';
import DataVis from './view/DataVis';

//Add routers to config
import {BrowserRouter, Routes, Route} from 'react-router-dom';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/stats" element={<Stats/>}/>
        <Route path="/settings" element={<SettingsPage/>}/>
        <Route path="/DataVis" element={<DataVis/>}/>
      </Routes>
    </BrowserRouter>
  )
}
