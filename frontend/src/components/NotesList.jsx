import axios from 'axios'
import { useEffect, useState } from 'react'
import { toast, ToastContainer } from 'react-toastify'
import { format } from 'timeago.js'
import { Link } from 'react-router-dom'

const NotesList = () => {
  const [notes, setNotes] = useState([])

  useEffect(() => {
    const fetchNotes = async () => {
      const res = await axios.get('http://localhost:4000/api/notes')

      setNotes(res.data)
    }

    fetchNotes()
  }, [])

  const deleteNote = async id => {
    await axios.delete(`http://localhost:4000/api/notes/${id}`)

    setNotes(notes.filter(note => note._id !== id))

    const notify = () => toast("Note Deleted!");
    notify()
  }
  
  return (
    <div className="row">
      {
        notes.map(note => (
          <div key={note._id} className="col-md-4 p-2">
            <div className="card">
              <div className="card-header d-flex justify-content-between">
                <h5>{note.title}</h5>
                <Link 
                  to={'/edit/' + note._id}
                  className='btn btn-warning'>
                  Edit
                </Link>
              </div>
              <div className="card-body">
                <p>{note.content}</p>
                <p>Author: {note.author}</p>
                <p>When: {format(note.date)}</p>
              </div>
              <div className="card-footer">
                <button 
                  onClick={() => deleteNote(note._id)}
                  className='btn btn-danger me-3'>
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))
      }
      <ToastContainer />
    </div>
  )
}

export default NotesList