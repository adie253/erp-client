import { useState, useEffect } from 'react';
// import axios from 'axios';
import './App.css';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './components/Login';
import Home from './components/Home';
import Admission from './components/Admission';

const theme = createTheme({
  palette: {
    primary: {
      main: '#25486cff',
    },
    secondary: {
      main: '#dc004e',
    },
  },
});

function App() {
  return (
    <ThemeProvider theme={theme}>
      <Router>
        {/* <Navbar /> If you want Navbar on all pages, uncomment this */}
        <Routes>
          <Route path="/" element={<Login />} />
          <Route path="/home" element={<Home />} />
          <Route path="/admission" element={<Admission />} />
        </Routes>
      </Router>
    </ThemeProvider>
  );
}

export default App;
