import { Outlet } from 'react-router-dom';
import NavB from '../Universal/NavB';

const MainView = () => {
  return (
    <>
      <NavB />
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default MainView;