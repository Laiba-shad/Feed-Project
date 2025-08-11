
const express = require('express');
const app = express();
const morgan = require('morgan');
const dotenv = require ('dotenv')
const cors = require('cors')
const connectDB = require('./config/db.js')

//env config
dotenv.config();
const path = require('path');
dotenv.config({ path: path.join(__dirname, '.env') });


// DEBUG: check env variables
console.log("EMAIL_USER:", process.env.EMAIL_USER);
console.log("EMAIL_PASS:", process.env.EMAIL_PASS ? "Loaded" : "Missing");

//db connection
connectDB();
//rest obj 
const PORT = process.env.PORT || 8081

//middleware
app.use(express.json());
app.use(morgan("dev"));
app.use(cors());
//routes

app.use('/api/v1/auth', require('./routes/authRoutes'));

app.use('/api/v1', require('./routes/userRoute'));
app.use('/posts', postsRouter);
const usersRouter = require('./routes/users');
app.use('/users', usersRouter);


    
app.listen(PORT, () => {
  console.log(`Server running http://localhost:${PORT}`.bgMagenta);
});
