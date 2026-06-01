import { useContext } from 'react'
import './App.css'
import MyForm from './Components/Form'

function App() {

  const theme = useContext(ThemeComtext);
  
  return (
    <>
      <div>test</div>
      <MyForm />
    </>
  )
}

export default App
