import { useState } from 'react'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify';

const CreateUser = ({ users, setUsers }) => {
  const [username, setUsername] = useState('')

  const onChangeUserName = e => {
    setUsername(e.target.value)
  }

  const onSubmit = async e => {
    e.preventDefault()
    const res = await axios.post('http://localhost:4000/api/users', {
      username
    })

    const notify = () => toast("User Created!");
    notify()

    setUsers([...users, res.data])
    setUsername('')
  }

  const deleteUser = async id => {
    await axios.delete(`http://localhost:4000/api/users/${id}`)

    setUsers(users.filter(user => user._id !== id))

    const notify = () => toast("User Deleted!");
    notify()
  }

  return (
    <div className='row'>
      <div className="col-md-4 mb-4">
        <div className="card card-body">
          <h3>Create New User</h3>
          <form onSubmit={onSubmit}>
            <div className="form-group">
              <input required value={username} onChange={onChangeUserName} type="text" className='form-control' />
            </div>
            <button type='submit' className='btn btn-primary mt-3'>
              Save
            </button>
          </form>
        </div>
      </div>
      <div className="col-md-8">
        <ul className="list-group">
          {
            users.map(user => (
              <li 
                onDoubleClick={() => {
                  deleteUser(user._id)
                }}
                key={user._id} 
                className='list-group-item list-group-item-action'>
                {user.username}
              </li>)
            )
          }
        </ul>
      </div>
      <ToastContainer />
    </div>
  )
}

export default CreateUser