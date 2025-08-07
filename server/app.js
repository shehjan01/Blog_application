const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const hpp = require('hpp');
const cookieParser = require('cookie-parser');
const path = require('path');

require('dotenv').config();

const errorHandler = require('./middleware/error');

const app = express();
// 
app.use(cors({
    origin: process.env.FRONTEND_URL || 'http://localhost:3000',
    credentials: true,
}));

app.use(helmet());

if(process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

const limiter = rateLimit({
    max: 100,
    windowMs: 60 * 60 * 1000,
    message : "Too many requests, please try again later.",
});

app.use('/api',limiter);

app.use(express.json({limit: '10kb'}));
app.use(express.urlencoded({extended: true, limit: '10kb'}));
app.use(cookieParser());

app.use(hpp());

app.get('/', (req, res) => {
    res.send('🚀 Blog API is running!');
});
// app.use('/api/v1/auth',require('./routes/authRoutes'));
// app.use('/api/v1/users',require('./routes/userRoutes'));
// app.use('/api/v1/blogs',require('./routes/blogRoutes'));
// app.use('/api/v1/comments',require('./routes/commentRoutes'));
// app.use('/api/v1/chat',require('./routes/chatRoutes'));
// app.use('/api/v1/story',require('./routes/storyRoutes'));

// app.use(errorHandler);

module.exports = app;
