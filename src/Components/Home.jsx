import { useEffect, useState } from 'react'
import MainHeader from './Header/MainHeader'
import TopHeader from './Header/TopHeader'
import Navbar from './Header/Navbar'

const Home = () => {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <>
      {isLoading ? (
        <div className="loader-wrapper">
          <img src="/assets/images/furniture1/loader.gif" alt="loader" />
        </div>
      ) : (
        <>
          {/* 1. Header stays at the top */}
          <header id="stickyheader">
            <TopHeader />
            <MainHeader />
            <Navbar />
          </header>

          <div className="mobile-fix-option"></div>
        </>
      )}
    </>
  )
}

export default Home
