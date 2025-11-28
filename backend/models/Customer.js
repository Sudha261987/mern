const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  address: { type: String },
  owner: { type: mongoose.Schema.Types.ObjectId, ref: 'User' } // optional: link to user
}, { timestamps: true });

module.exports = mongoose.model('Customer', customerSchema);
