import './App.css'
import Clock from "../../components/Clock/Clock.jsx";

function App()
{
  return (
    <>
        <Clock title="Годинник" mode={'analog'}/>
        <Clock title="Годинник" mode={'digital'}/>
    </>
  )
}

export default App
