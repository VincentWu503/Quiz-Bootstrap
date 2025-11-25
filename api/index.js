const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const app = express();

const port = 3001

app.use(cors())
app.use(bodyParser.json({limit: '2mb'}))

require('../api/routes/routes.js')(app);

app.listen(port, () => {
  console.log(`App running on port ${port}.`)
})