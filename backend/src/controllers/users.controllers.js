const User = require('../models/User')

const usersCtrl = {}

usersCtrl.getUsers = async (req, res) => {
  const users = await User.find()

  res.json(users)
}

usersCtrl.createUsers = async (req, res) => {
  const { username } = req.body

  const newUser = new User({
    username
  })

  await newUser.save()

  res.json(newUser)
}

usersCtrl.getUser = async (req, res) => {
  const user = await User.findById(req.params.id)

  res.json(user)
}

usersCtrl.updateUser = async (req, res) => {
  const { username } = req.body

  await User.findByIdAndUpdate(req.params.id, {
    username
  })

  res.json({message: 'User Updated'})
}

usersCtrl.deleteUser = async (req, res) => {
  await User.findByIdAndDelete(req.params.id)

  res.json({message: 'User Deleted'})
}

usersCtrl.deleteUsers = async (req, res) => {
  await User.deleteMany({})
  res.json({message: 'Users Deleted'})
}

module.exports = usersCtrl