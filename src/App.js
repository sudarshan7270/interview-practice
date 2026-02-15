import logo from './logo.svg';
import './App.css';
import { Route, Routes } from 'react-router-dom';
import React, { Fragment, Suspense, useContext } from 'react';
import { AppContext, Context } from './AppContext.js';

function App() {
  const ToDoList = React.lazy(() => import("./Pages/ToDoList.jsx"))
  const Counter = React.lazy(() => import("./Pages/Counter.jsx"))
  const Users = React.lazy(() => import("./Pages/Users.jsx"))
  const Question = React.lazy(() => import("./Pages/Question.jsx"))
    const PaginatedComponent = React.lazy(() => import("./Component/PaginatedComponent.jsx"))

  const { theme, setTheme } = useContext(Context)

  const handleTheme = () => {
    if (theme === "light") {
      setTheme("dark")
    } else {
      setTheme("light")
    }
  }

  return (
    <div className={`App ${theme === "light" ? "light-theme" : "dark-theme"}`}  >
      <header>
        <button onClick={() => handleTheme()}>Theme: {theme}</button>
      </header>
      <Suspense fallback={<p>...Loading</p>}>
        <Routes>
          <Route path='/todo' element={<ToDoList />} />
          <Route path='/counter' element={<Counter />}></Route>
          <Route path='/users' element={<Users />}></Route>
          <Route path='/question' element={<Question />}></Route>
          <Route path='/pagination' element={<PaginatedComponent />}></Route>

        </Routes>
      </Suspense>
    </div>
  );
}

export default App;

{/* <Suspense fallback={<p>loading</p>}>
<Routes>
  <Route></Route></Routes>
</Suspense> */}
