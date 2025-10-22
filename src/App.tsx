import {RouterProvider} from 'react-router';
import {router} from './routes/Routes';
import Providers from './context/Providers';

function App() {
  return (
    <>
      <Providers>
        <RouterProvider router={router} />,
      </Providers>
    </>
  );
}

export default App;
