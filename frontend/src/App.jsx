import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'

import { BrowserRouter as Router, Route, Routes } from 'react-router-dom'

import Navigation from './components/Navigation'
import CreateNote from './components/CreateNote'
import NotesList from './components/NotesList'
import CreateUser from './components/CreateUser'
import { useEffect, useState } from 'react'
import axios from 'axios'

function App() {
  const [users, setUsers] = useState([])
  
  useEffect(() => {
    const fetchUsers = async () => {
      const res = await axios.get('http://localhost:4000/api/users')

      setUsers(res.data)
    }

    fetchUsers()
  }, [])

  return (
    <Router>
      <Navigation />

      <div className="container p-4">
        <Routes>
          <Route path='/' element={<NotesList />} />
          <Route path='/edit/:id' element={<CreateNote users={users} />} />
          <Route path='/create' element={<CreateNote users={users} />} />
          <Route path='/user' element={<CreateUser users={users} setUsers={setUsers} />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
