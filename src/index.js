import React from "react";
import "./index.css";
import App from "./App";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import  Store  from "./Redux/store";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  
  <Provider store={Store}>

    <App />
  </Provider>
  
);
