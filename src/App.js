import logo from './logo.svg';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import React, { Fragment, Suspense } from 'react';

function App() {
  const ToDoList = React.lazy(() => import("./Pages/ToDoList.jsx"))


  return (
    <div className="App" style={{margin:"16px"}}>
      <Suspense fallback={<p>...Loading</p>}>
        <Routes>
          <Route path='/todo' element={<ToDoList />} />
        </Routes>
      </Suspense>
    </div>
  );
}

export default App;
