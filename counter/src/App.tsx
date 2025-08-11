import React, { useState } from 'react';
// import logo from './logo.svg';
import './App.css';
// import { setDefaultResultOrder } from 'dns';

function App() {
  const [variable, setVariable] = useState(0);
  function editVariable() {
    setVariable((prev) =>prev + 1);
    console.log(variable);
  }
  return (
    <div className="App">
      <button onClick={() => editVariable()}>count +1</button>
      <h1>{variable}</h1>
    </div>
  );
}

export default App;
