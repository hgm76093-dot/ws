import "./App.css";

import reactimage from "./assets/react img.png" 

const App = () => {
  let country = "france";
  let year = new Date().getFullYear();
  return (
    <div id="container">
      <h1>Welcome to react JS</h1> 
      <img src={reactimage} alt="" />
      <p>Hello {country}</p>
      <p>{year}</p>
      <button className="btn">Get started</button>
    </div>
  );
};

export default App;
