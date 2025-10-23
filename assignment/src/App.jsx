import TopNav from './components/header/Topnav/topnav'
import NavBar from './components/header/navbar/navbar'
import Banner from './components/body/banner/banner'
import Categories from './components/body/categories/categories'
import Arrivals from './components/body/new arrivals/arrivals'
import Blogs from './components/body/blogs/blogs'
import './App.css'
import Footer from './components/footer/footer'

function App() {
  return(
    <>
        <TopNav/>
        <NavBar/>
        <Banner/>
        <Categories/>
        <Arrivals/>
        <Blogs/>
        <Footer/>
    </>
  )
  
}

export default App
