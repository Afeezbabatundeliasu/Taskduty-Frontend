import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainView from './Components/Main/MainView';
import { TaskP } from './Components/Pages/TaskP';
import { NewTaskP } from './Components/Pages/NewTaskP';
import { EditTaskP } from './Components/Pages/EditTP';
import CoverP  from './Components/Pages/CoverP';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<CoverP />} />
        <Route element={<MainView />}>
          <Route path="/TaskP" element={<TaskP/>} />
          <Route path="/NewTaskP" element={<NewTaskP />} />
          <Route path="/EditTaskP/:id" element={<EditTaskP />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;

