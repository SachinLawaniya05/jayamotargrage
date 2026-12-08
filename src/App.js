import { Toaster } from 'react-hot-toast';
import { RouterProvider } from 'react-router-dom';
import './App.css';
import router from './Router/Routes/Routes';

function App() {

  return (
    <div className='page-shell'>
      <RouterProvider router={router} />
      <Toaster position='top-center' />
    </div>
  );
}

export default App;
