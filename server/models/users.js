const mongoose = require ('mongoose');
const validator = require ('validator');
const { link } = require('../app');

const userSchema = new mongoose.Schema ({
    name:{
        type: String,
        required: [true, 'Please tell us your name'],
        maxlength: [50, 'Name cannot be more than 50 characters'],
    },
    email:{
        type:String,
        required:[true, 'Please provide your email'],
        unique: true,
        lowercase: true,
        validate: [validator.isEmail, 'Please provide a valid email address'],
    },
    photo:{
        type: String,
        default: 'default.jpg',
    },
    role:{
        type: String,
        enum: ['user', 'admin'],
        default: 'user',
    },
    password:{
        type: String,
        required: [true, 'Please provide a password'],
        minlength: [8, 'Password must be at least 8 characters long'],
        select: false, 
    },
    passwordChangedAt:{
        type: Date,
    },
    passwordResetToken:{
        type: String,
    },
    passwordResetExpires:{
        type: Date,
    },
    active:{
        type: Boolean,
        default: true,
        select: false, 
    },
    followers:{
        type: [mongoose.Schema.Types.ObjectId],
        ref: 'User',
        default: [],
    },
    following:{
        type: [mongoose.Schema.Types.ObjectId],
        ref: 'User',
        default: [],
    },
    bio:{
        type: String,
        maxlength: [500, 'Bio cannot be more than 500 characters'],
        default: '',
    },
    website:{
        type: String,
        validate: [validator.isURL, 'Please provide a valid URL'],
        default: '',
    },
    socialmedia:{
        twitter: {
            type: String,
            validate: [validator.isURL, 'Please provide a valid Twitter URL'],
            default: '',
        },
        facebook: {
            type: String,
            validate: [validator.isURL, 'Please provide a valid Facebook URL'],
            default: '',
        },
        instagram: {
            type: String,
            validate: [validator.isURL, 'Please provide a valid Instagram URL'],
            default: '',
        },
        linkedin: {
            type: String,
            validate: [validator.isURL, 'Please provide a valid LinkedIn URL'],
            default: '',
        },
    },
    
},{timestamps: true,toJSON: { virtuals: true }, toObject: { virtuals: true }});

userSchema.index({ name:'text',email: 1  }); 

userSchema.virtual('blogs', {
    ref: 'Blog',
    foreignField: 'author',
    localField: '_id',
});

userSchema.virtual('stories', {
    ref: 'Story',
    foreignField: 'author',
    localField: '_id',
});

const User = mongoose.model ('User', userSchema);
module.exports = User;