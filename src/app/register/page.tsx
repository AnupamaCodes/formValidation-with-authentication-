'use client';
import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import './register.css';
import axios from "axios";


export default function FormPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    gender: '',
    relocate: '',
    dob: '',
    address: '',
    location: '',
    state: '',
    zip: '',
    country: '',
    qualification: '',
    experience: '',
    skills: '',
    linkedin: '',
    github: '',
    portfolio: '',
    language: '',
    hobbies: '',
    marital: '',
    nationality: '',
    bloodgroup: '',
    emergencyContact: '',
    jobRole: '',
    salaryExpectation: '',
    department: '',
    availability: '',
    employmentType: '',
    preferredLocation: '',
    reference: '',
    resume: '',
    coverLetter: '',
    certifications: '',
    projects: '',
    achievements: '',
    managerName: '',
    managerEmail: '',
    noticePeriod: '',
    expectedJoining: '',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value, files } = e.target as HTMLInputElement;
    setFormData({
      ...formData,
      [name]: files ? files[0].name : value,
    });
    
    setErrors((prev) => ({ ...prev, [name]: '' }));
  };

  const validateForm = () => {
    let newErrors: { [key: string]: string } = {};
    
    Object.keys(formData).forEach((key) => {
      if (!formData[key as keyof typeof formData]) {
        newErrors[key] = 'This field is required';
      }
    });
    //p.w
      // Password regex check
  const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
  if (formData.password && !passwordRegex.test(formData.password)) {
    newErrors.password = 'Password must be 8+ chars, include uppercase, lowercase, number & special char';
  }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;
  
    try {
      const res = await axios.post("/api/register", formData, {
        headers: { "Content-Type": "application/json" },
      });
  
      const data = res.data;
  
      alert("Form submitted successfully ✅");
      router.push("/login");
    } catch (err: any) {
      console.error("Register error:", err);
  
      if (err.response) {
        const data = err.response.data;
  
        if (data.error === "Email already exists") {
          setErrors((prev) => ({ ...prev, email: "This email is already registered" }));
        } else if (data.error === "Phone already exists") {
          setErrors((prev) => ({ ...prev, phone: "This phone number is already registered" }));
        } else {
          alert(data.error || "Something went wrong");
        }
      } else {
        alert("Server error, please try again.");
      }
    }
  };
  
  return (
    <div className="form-container">
      <h2>Employee Registration Form</h2>
      <form onSubmit={handleSubmit} className="grid-form">
        {/* Personal Details */}
        <label>
          Full Name
          <input type="text" name="name" value={formData.name} onChange={handleChange} />
          {errors.name && <span className="error">{errors.name}</span>}
        </label>

        <label>
          Email Address
          <input type="email" name="email" value={formData.email} onChange={handleChange} />
          {errors.email && <span className="error">{errors.email}</span>}
        </label>

        <label>
          Phone Number
          <input type="tel" name="phone" value={formData.phone} onChange={handleChange} />
          {errors.phone && <span className="error">{errors.phone}</span>}
        </label>

        <label>
          Password
          <input type="password" name="password" value={formData.password} onChange={handleChange} />
          {errors.password && <span className="error">{errors.password}</span>}
        </label>

        <label>
          Gender
          <select name="gender" value={formData.gender} onChange={handleChange}>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>
          {errors.gender && <span className="error">{errors.gender}</span>}
        </label>

        <label>
          Willing to Relocate?
          <select name="relocate" value={formData.relocate} onChange={handleChange}>
            <option value="">Select</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
          {errors.relocate && <span className="error">{errors.relocate}</span>}
        </label>

        <label>
          Date of Birth
          <input type="date" name="dob" value={formData.dob} onChange={handleChange} />
          {errors.dob && <span className="error">{errors.dob}</span>}
        </label>

        <label>
          Address
          <textarea name="address" value={formData.address} onChange={handleChange}></textarea>
          {errors.address && <span className="error">{errors.address}</span>}
        </label>

        <label>
        Location
          <input type="text" name="location" value={formData.location} onChange={handleChange} />
          {errors.location && <span className="error">{errors.location}</span>}
        </label>

        <label>
          State
          <input type="text" name="state" value={formData.state} onChange={handleChange} />
          {errors.state && <span className="error">{errors.state}</span>}
        </label>

        <label>
          Zip Code
          <input type="text" name="zip" value={formData.zip} onChange={handleChange} />
          {errors.zip && <span className="error">{errors.zip}</span>}
        </label>

        <label>
          Country
          <input type="text" name="country" value={formData.country} onChange={handleChange} />
          {errors.country && <span className="error">{errors.country}</span>}
        </label>

        {/* Education & Experience */}
        <label>
          Highest Qualification
          <input type="text" name="qualification" value={formData.qualification} onChange={handleChange} />
          {errors.qualification && <span className="error">{errors.qualification}</span>}
        </label>

        <label>
          Work Experience (Years)
          <input type="text" name="experience" value={formData.experience} onChange={handleChange} />
          {errors.experience && <span className="error">{errors.experience}</span>}
        </label>

        <label>
          Key Skills
          <textarea name="skills" value={formData.skills} onChange={handleChange}></textarea>
          {errors.skills && <span className="error">{errors.skills}</span>}
        </label>

        <label>
          LinkedIn Profile
          <input type="url" name="linkedin" value={formData.linkedin} onChange={handleChange} />
          {errors.linkedin && <span className="error">{errors.linkedin}</span>}
        </label>

        <label>
          GitHub Profile
          <input type="url" name="github" value={formData.github} onChange={handleChange} />
          {errors.github && <span className="error">{errors.github}</span>}
        </label>

        <label>
          Portfolio Website
          <input type="url" name="portfolio" value={formData.portfolio} onChange={handleChange} />
          {errors.portfolio && <span className="error">{errors.portfolio}</span>}
        </label>

        {/* Extra Info */}
        <label>
          Languages
          <input type="text" name="language" value={formData.language} onChange={handleChange} />
          {errors.language && <span className="error">{errors.language}</span>}
        </label>

        <label>
          Hobbies
          <input type="text" name="hobbies" value={formData.hobbies} onChange={handleChange} />
          {errors.hobbies && <span className="error">{errors.hobbies}</span>}
        </label>

        <label>
          Marital Status
          <input type="text" name="marital" value={formData.marital} onChange={handleChange} />
          {errors.marital && <span className="error">{errors.marital}</span>}
        </label>

        <label>
          Nationality
          <input type="text" name="nationality" value={formData.nationality} onChange={handleChange} />
          {errors.nationality && <span className="error">{errors.nationality}</span>}
        </label>

        <label>
          Blood Group
          <input type="text" name="bloodgroup" value={formData.bloodgroup} onChange={handleChange} />
          {errors.bloodgroup && <span className="error">{errors.bloodgroup}</span>}
        </label>

        <label>
          Emergency Contact No.
          <input type="text" name="emergencyContact" value={formData.emergencyContact} onChange={handleChange} />
          {errors.emergencyContact && <span className="error">{errors.emergencyContact}</span>}
        </label>

        {/* Job Preferences */}
        <label>
          Job Role Applied For
          <input type="text" name="jobRole" value={formData.jobRole} onChange={handleChange} />
          {errors.jobRole && <span className="error">{errors.jobRole}</span>}
        </label>

        <label>
          Salary Expectation
          <input type="text" name="salaryExpectation" value={formData.salaryExpectation} onChange={handleChange} />
          {errors.salaryExpectation && <span className="error">{errors.salaryExpectation}</span>}
        </label>

        <label>
          Preferred Department
          <input type="text" name="department" value={formData.department} onChange={handleChange} />
          {errors.department && <span className="error">{errors.department}</span>}
        </label>

        <label>
          Availability (Immediate / Notice Period)
          <input type="text" name="availability" value={formData.availability} onChange={handleChange} />
          {errors.availability && <span className="error">{errors.availability}</span>}
        </label>

        <label>
          Employment Type
          <select name="employmentType" value={formData.employmentType} onChange={handleChange}>
            <option value="">Select</option>
            <option value="Full-time">Full-time</option>
            <option value="Part-time">Part-time</option>
            <option value="Internship">Internship</option>
          </select>
          {errors.employmentType && <span className="error">{errors.employmentType}</span>}
        </label>

        <label>
          Preferred Job Location
          <input type="text" name="preferredLocation" value={formData.preferredLocation} onChange={handleChange} />
          {errors.preferredLocation && <span className="error">{errors.preferredLocation}</span>}
        </label>

        <label>
          Reference (if any)
          <input type="text" name="reference" value={formData.reference} onChange={handleChange} />
          {errors.reference && <span className="error">{errors.reference}</span>}
        </label>

        {/* Files & Projects */}
        <label>
          Resume
          <input type="file" name="resume" onChange={handleChange} />
          {errors.resume && <span className="error">{errors.resume}</span>}
        </label>

        <label>
          Cover Letter
          <input type="file" name="coverLetter" onChange={handleChange} />
          {errors.coverLetter && <span className="error">{errors.coverLetter}</span>}
        </label>

        <label>
          Certifications
          <textarea name="certifications" value={formData.certifications} onChange={handleChange}></textarea>
          {errors.certifications && <span className="error">{errors.certifications}</span>}
        </label>

        <label>
          Projects
          <textarea name="projects" value={formData.projects} onChange={handleChange}></textarea>
          {errors.projects && <span className="error">{errors.projects}</span>}
        </label>

        <label>
          Achievements
          <textarea name="achievements" value={formData.achievements} onChange={handleChange}></textarea>
          {errors.achievements && <span className="error">{errors.achievements}</span>}
        </label>

        {/* Manager Details */}
        <label>
          Last Manager's Name
          <input type="text" name="managerName" value={formData.managerName} onChange={handleChange} />
          {errors.managerName && <span className="error">{errors.managerName}</span>}
        </label>

        <label>
          Last Manager's Email
          <input type="email" name="managerEmail" value={formData.managerEmail} onChange={handleChange} />
          {errors.managerEmail && <span className="error">{errors.managerEmail}</span>}
        </label>

        <label>
          Notice Period
          <input type="text" name="noticePeriod" value={formData.noticePeriod} onChange={handleChange} />
          {errors.noticePeriod && <span className="error">{errors.noticePeriod}</span>}
        </label>

        <label>
          Expected Joining Date
          <input type="date" name="expectedJoining" value={formData.expectedJoining} onChange={handleChange} />
          {errors.expectedJoining && <span className="error">{errors.expectedJoining}</span>}
        </label>

        <button type="submit" className="btn">Submit</button>
        
      </form>
    </div>
  );
}
