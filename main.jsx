import React from "react";
import ReactDOM from "react-dom/client";
import Login from "./Login.jsx";
import Registration from "./Registration.jsx";


function Main() {
  return (
    <Registration />
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <Main />
  </React.StrictMode>
);