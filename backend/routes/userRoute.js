const express = require('express');
const { getAllUsers } = require('../controllers/userController');
const router = express.Router();


const users = [
  { id: '1', name: 'Alice' },
  { id: '2', name: 'Bob' },
];
router.get('/', (req, res) => {
  res.json(users);
});
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id); // or find by your user id field
 if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }

});
router.get('/:id', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/all-users', getAllUsers);

 //admin middleware later

module.exports = router;
