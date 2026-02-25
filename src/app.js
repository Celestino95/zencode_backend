const express = require('express');
const cors = require('cors');
const helmet = require('helmet');


const candidate_Routes = require('./routes/candidate.routes');
const error_Middleware = require('./middlewares/error.middleware');

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());


app.use('/api/candidates', candidate_Routes);

app.use(error_Middleware);

module.exports = app;