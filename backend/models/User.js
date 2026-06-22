import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true,
    trim: true
  },
  email: { 
    type: String, 
    required: true, 
    unique: true,
    trim: true,
    lowercase: true 
  },
  password: { 
    type: String, 
    required: true 
  }
}, { 
  timestamps: true // Isse createdAt aur updatedAt automatically add ho jayega
});

// ES6 Default Export standard
const User = mongoose.model('User', UserSchema);
export default User;