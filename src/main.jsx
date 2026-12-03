import React from "react"
import reactDom from "react-dom/client"
import { Provider } from "react-redux"
import App from "./App"
import store from "./store"

reactDom.createRoot(document.getElementById('root')).render(

  <Provider store={store}>
      <App />
  </Provider>
)
