// app/models/user.ts
import mongoose, { Schema, Document } from 'mongoose';

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;
  phone?: string;
  gender?: string;
  // ... (rest of your fields)
}

const UserSchema: Schema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    phone: { type: String,required: true, unique: true },
    gender: { type: String },
    location: { type: String },
    jobRole: { type: String },
    department: { type: String },
    experience: { type: String },
    relocate: { type: String },
    dob: { type: String },
    address: { type: String },
    state: { type: String },
    zip: { type: String },
    country: { type: String },
    qualification: { type: String },
    skills: { type: String },
    linkedin: { type: String },
    github: { type: String },
    portfolio: { type: String },
    language: { type: String },
    hobbies: { type: String },
    marital: { type: String },
    nationality: { type: String },
    bloodgroup: { type: String },
    emergencyContact: { type: String },
    salaryExpectation: { type: String },
    availability: { type: String },
    employmentType: { type: String },
    preferredLocation: { type: String },
    reference: { type: String },
    resume: { type: String },
    coverLetter: { type: String },
    certifications: { type: String },
    projects: { type: String },
    achievements: { type: String },
    managerName: { type: String },
    managerEmail: { type: String },
    noticePeriod: { type: String },
    expectedJoining: { type: String },
  },
  { timestamps: true }
);

export default mongoose.models.User || mongoose.model<IUser>('User', UserSchema);
