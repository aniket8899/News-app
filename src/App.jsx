import { useEffect } from 'react'
import './App.css'
import Category from './componenets/Category'
import Footer from './componenets/Footer'
import Navbar from './componenets/Navbar'
import News from './pages/News'


function App() {

 

  return (
    <>
     <Navbar className={"sticky top-0 z-20"}/>
     <Category className=" py-10 sticky top-14 z-10 bg-base-100"/>
     <News className={"pb-10"}/>
     <Footer/>
    </>
  )
}

export default App
