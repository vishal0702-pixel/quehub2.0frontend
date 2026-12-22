import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import Home from "./components.js/home";
import { store } from "./store/store";

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Home />
      </BrowserRouter>
    </Provider>
  );
}

export default App;
