const mongoose = require('mongoose')

const Schema = mongoose.Schema;

const bcrypt = require('bcrypt')

var uniqueValidator = require('mongoose-unique-validator')

const UserSchema = new Schema({
    email: {
        type: String,
        required: [true, 'Please provide email'],
        unique: true
    },
    username: {
        type: String,
        required: [true, 'Please provide username'],
        unique: true
    },
    password: {
        type: String,
        required: [true, 'Please provide password'],
    },
    activated: {
        type: Boolean,
        default: false
    },
    verificationToken: {
        token: { type: String },
        expires: { type: Date }
    },
    firstName: {
        type: String,
        required: [true, 'Please provide first name'],
    },
    lastName: {
        type: String,
        required: [true, 'Please provide last name'],
    },
    userType: {
        type: String,
        required: true,
        enum: ['Admin', 'Patient', 'Doctor'],
    }
},
    {
        timestamps: true
    });

UserSchema.plugin(uniqueValidator, { message: '{PATH} must be unique' })

// hashing password
UserSchema.pre('save', function (next) {
    const user = this;
    if (!user.isModified('password')) {
        return next();
    }
    if (typeof user.password === 'string' && (user.password.startsWith('$2a$') || user.password.startsWith('$2b$') || user.password.startsWith('$2y$')) && user.password.length === 60) {
        return next();
    }
    bcrypt.hash(user.password, 10, (error, hash) => {
        if (error) return next(error);
        user.password = hash;
        next();
    });
});

UserSchema.pre('updateOne', function (next) {
    const update = this.getUpdate();
    const password = update?.$set?.password || update?.password;
    if (!password) {
      return next();
    }
    if (typeof password === 'string' && (password.startsWith('$2a$') || password.startsWith('$2b$') || password.startsWith('$2y$')) && password.length === 60) {
      return next();
    }
    bcrypt.hash(password, 10, (err, hash) => {
      if (err) {
        return next(err);
      }
      if (update.$set) {
        update.$set.password = hash;
      } else {
        update.password = hash;
      }
      next();
    });
});
  
  

const User = mongoose.model('User', UserSchema);

module.exports = User;