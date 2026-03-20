const express = require('express')
const url = require('../controller/url')

const router = express.Router()

router.post('/', url.shortURL)
router.get('/:id', url.accessURL)

module.exports = router;