import { BrowserRouter, Route, Routes } from 'react-router-dom'
import ListEmployeeComponent from './components/ListEmployeeComponent'
import Header from './components/Header'
import Footer from './components/Footer'
import Employee from './components/Employee'

function App() {
  return (
    <BrowserRouter>
    
      <div className="h-dvh flex flex-col">
        
        <Header />

        
        <main className="flex-grow mt-20">
          <Routes>
            <Route path="/" element={<ListEmployeeComponent />} />
            <Route path="/employees" element={<ListEmployeeComponent />} />
            <Route path="/add-employee" element={<Employee />} />
            <Route path="/update-employee/:id" element={<Employee />} />
          </Routes>
        </main>

        
        <Footer />
      </div>
    </BrowserRouter>
  )
}

export default App
