import React from "react"
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom"
// import ProtectedRoute from "./components/ProtectedRoute"

import { ErrorPage } from "./pages/404"
import { Login } from "./pages/login"
import { SignUp } from "./pages/signUp"
import { MainPage } from "./pages/main"

function Logout() {
  localStorage.clear()
  return <Navigate to="/login" />
}

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={ <MainPage /> } errorElement={ <ErrorPage />} />
        <Route path="/login" element={ <Login /> } errorElement={ <ErrorPage />} />
        <Route path="/signUp" element={ <SignUp /> } errorElement={ <ErrorPage />} />
        <Route path="*" element={<ErrorPage />} />
      </Routes>      
    </BrowserRouter>
  )
}

export default App
