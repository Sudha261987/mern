const Customer = require('../models/Customer.js');

// Create
const createCustomer = async (req, res) => {
  try {
    const { name, email, phone, address } = req.body;
    if (!name || !email) return res.status(400).json({ message: 'Name and email required' });

    const customer = await Customer.create({
      name, email, phone, address, owner: req.user ? req.user._id : undefined
    });
    res.status(201).json(customer);
  } catch (err) {
    console.error('CreateCustomer Error:', err);
    res.status(500).json({ message: 'Server error',customer});
  }
};

// List
const getCustomers = async (req, res) => {
  try {
    // optionally filter by owner
    const customers = await Customer.find().sort({ createdAt: -1 });
    res.json(customers);
  } catch (err) {
    console.error('GetCustomers Error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get one
const getCustomer = async (req, res) => {
  try {
    const customer = await Customer.findById(req.params.id);
    if (!customer) return res.status(404).json({ message: 'Customer not found' });
    res.json(customer);
  } catch (err) {
    console.error('GetCustomer Error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Update
const updateCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!customer) return res.status(404).json({ message: 'Customer not found' });
    res.json(customer);
  } catch (err) {
    console.error('UpdateCustomer Error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete
const deleteCustomer = async (req, res) => {
  try {
    const customer = await Customer.findByIdAndDelete(req.params.id);
    if (!customer) return res.status(404).json({ message: 'Customer not found' });
    res.json({ message: 'Customer removed' });
  } catch (err) {
    console.error('DeleteCustomer Error:', err);
    res.status(500).json({ message: 'Server error' });
  }
};

module.exports = {
  createCustomer, getCustomers, getCustomer, updateCustomer, deleteCustomer
};
