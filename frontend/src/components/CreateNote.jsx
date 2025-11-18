/* eslint-disable react-hooks/exhaustive-deps */
import axios from "axios"
import { useEffect, useState } from "react"
import DatePicker from 'react-datepicker'
import 'react-datepicker/dist/react-datepicker.css'
import { useNavigate, useParams } from "react-router-dom";
import { ToastContainer, toast } from 'react-toastify';

const CreateNote = ({ users }) => {
  const navigate = useNavigate()
  const { id } = useParams()
  const [userSelected, setUserSelected] = useState('')
  const [date, setDate] = useState(new Date())
  const [content, setContent] = useState('')
  const [title, setTitle] = useState('')

  useEffect(() => {
    if (id) {
      const fetchNote = async () => {
        const { data } = await axios.get('http://localhost:4000/api/notes/' + id)

        setContent(data.content)
        setDate(new Date(data.date))
        setTitle(data.title)
        setUserSelected(data.author)
      }

      fetchNote()
    } else {
      setContent('')
      setDate(new Date())
      setTitle('')
      setUserSelected(users[0]?.username)
    }
  }, [id])

  useEffect(() => {
    if (!id && users.length > 0) {
      setUserSelected(users[0].username)
    }
  }, [users, id])

  const onSubmit = async e => {
    e.preventDefault()
    
    const newNote = {
      content,
      date,
      title,
      author: userSelected
    };

    if (id) {
      await axios.put('http://localhost:4000/api/notes/'+id, newNote)

      toast("Note Edited!");

      navigate('/')
    } else {
      await axios.post('http://localhost:4000/api/notes', newNote)

      toast("Note Created!");

      // reset initial values of states
      setDate(new Date())
      setContent('')
      setTitle('')
    }
  }

  const onChangeDate = date => {
    setDate(date)
  }

  const onInputChange = e => {
    switch (e.target.name) {
      case 'user-selected':
        setUserSelected(e.target.value)
        break;
      case 'title':
        setTitle(e.target.value)
        break;
      case 'content':
        setContent(e.target.value)
        break
    }
  }

  return (
    <div className="col-md-6 offset-md-3">
      <form onSubmit={onSubmit} className="card card-body">
        {
          id ? <h3>Edit Note</h3> : <h3>Create Note</h3>
        }

        {/** SELECT USER */}
        <div className="form-group">
          <select 
            name='user-selected'
            value={userSelected}
            onChange={onInputChange}
            className='form-control'
          >
            {
              users.map(user => (
                <option value={user.username} key={user._id}>
                  {user.username}
                </option>
              ))
            }
          </select>
        </div>

        <div className="form-group mt-3">
          <input 
            type="text" 
            onChange={onInputChange}
            className="form-control" 
            placeholder="Title" 
            value={title}
            name="title"
            required 
          />
        </div>

        <div className="form-group mt-3">
          <textarea 
            onChange={onInputChange}
            className="form-control" 
            value={content}
            placeholder="Content" 
            name="content"
            required 
          ></textarea>
        </div>

        <div className="form-group mt-3">
          <DatePicker
            className="form-control"
            selected={date}
            onChange={onChangeDate}
          />
        </div>

        <div>
          <button
            className='btn btn-primary mt-3'
            type='submit'
          >
            Save
          </button>
        </div>
      </form>
      <ToastContainer />
    </div>
  )
}

export default CreateNote