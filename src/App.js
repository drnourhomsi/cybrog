import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'


import './App.css'



import { Container } from './components'
import {Home, Profile} from './Pages'
import { Header, Footer } from './sections'


const App = () => {
    return (
        <>
            <Router basename={'/react'}>
                <Header />
                <Container>
                    <Routes>
                        <Route path='/' element={<Home />} />
                        <Route path='/profile' element={<Profile />} />
                    </Routes>
                </Container>
                <Footer />
            </Router>
        </>
    )
}

export default App