import { ThemeProvider } from './contexts/ThemeContext.jsx';
import Header from './Components/Header.jsx';
import './App.css'
import MyForm from './Components/Form'

function App() {
  return (
    <>
    <ThemeProvider>
        <div className="app">
          <Header />
          <MyForm />
        </div>
    </ThemeProvider>
    </>
  )
}

export default App;
