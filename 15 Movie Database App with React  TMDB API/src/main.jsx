import App from "./App.jsx";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./index.css";
import { ScrollToTop } from "./components/ScrollToTop.jsx";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
  <ScrollToTop />
    <App />
  </BrowserRouter>,
);

/*
npm create vite@latest . -- --template react

npm install -D nodemon -- -- add nodemon
npm install axios  -- -- add axios
npm install bootstrap -- -- add bootstrap
npm install react-router-dom -- -- add react-router-dom


9af9dc1fceeb5a161f3b22fea1cf3630 ==> api key

npm run dev -- -- start server

*/
