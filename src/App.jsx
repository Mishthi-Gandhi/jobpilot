import './App.css'
import { JobProvider } from './context/JobContext'
import { ThemeProvider} from '@mui/material/styles';
import { CssBaseline
 } from '@mui/material';
 import { useState } from 'react';
import Dashboard from './pages/Dashboard'
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { darkTheme,lightTheme } from './components/Theme';
function App() {
 const[darkMode,setDarkMode]=useState(false);
  return (
    <ThemeProvider theme={darkMode?darkTheme:lightTheme}>
      <CssBaseline/>
     <LocalizationProvider dateAdapter={AdapterDayjs}>
    <JobProvider>
      <Dashboard darkMode={darkMode} toggleTheme={()=>
        {
          setDarkMode((prev)=>!prev)
        }
      }></Dashboard>
    </JobProvider>
      </LocalizationProvider>
      </ThemeProvider>
  )}
export default App
