const mongoose = require("mongoose");

const patientSchema = new mongoose.Schema({
  fullName: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  phone: {
    type: String,
    required: true
  },
  age: {
    type: Number,
    min: 0
  },
  gender: String,
  disease: {
    type: String,
    required: true
  },
  doctorAssigned: {
    type: String,
    required: true
  },
  admissionDate: {
    type: Date,
    default: Date.now
  },
  roomNumber: String,
  patientType: {
    type: String,
    enum: ["Inpatient", "Outpatient"]
  },
  status: {
    type: String,
    default: "Admitted"
  }
});

module.exports = mongoose.model("Patient", patientSchema);