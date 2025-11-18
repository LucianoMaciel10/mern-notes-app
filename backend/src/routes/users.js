const { Router } = require('express')
const router = Router()

const { createUsers, deleteUser, getUser, getUsers, updateUser, deleteUsers } = require('../controllers/users.controllers')

router.route('/')
  .get(getUsers)
  .post(createUsers)
  .delete(deleteUsers)

router.route('/:id')
  .get(getUser)
  .put(updateUser)
  .delete(deleteUser)

module.exports = router