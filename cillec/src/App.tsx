
import Layout from "./layout/Layout";
import Home from "./page/Home";
import LoginApi from "./page/LoginApi";
import Rebalancing from "./page/Rebalancing";
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
function App() {

  const router = createBrowserRouter([
    {
        path:"/",
        element:<Layout/>,
        children:([
          { index: true, element: <Home /> },
          {path: 'login', element:<LoginApi/> },
          {path: 'Rebalancing', element:<Rebalancing/> }
        ])


    }


  ])

  return (
    <>
      <RouterProvider router={router}/>
     
    </>
  );
}

export default App;
