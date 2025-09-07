'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import './editPage.css';
import axios from 'axios';

interface EmployeeData {
  name: string;
  email: string;
  phone: string;
  password: string;
  gender: string;
  relocate: string;
  dob: string;
  address: string;
  location: string;
  state: string;
  zip: string;
  country: string;
  qualification: string;
  experience: string;
  skills: string;
  linkedin: string;
  github: string;
  portfolio: string;
  language: string;
  hobbies: string;
  marital: string;
  nationality: string;
  bloodgroup: string;
  emergencyContact: string;
  jobRole: string;
  salaryExpectation: string;
  department: string;
  availability: string;
  employmentType: string;
  preferredLocation: string;
  reference: string;
  resume: string;
  coverLetter: string;
  certifications: string;
  projects: string;
  achievements: string;
  managerName: string;
  managerEmail: string;
  noticePeriod: string;
  expectedJoining: string;
}

interface Props {
  params: { id: string };
}

export default function EditEmployee({ params }: Props) {
  const router = useRouter();
  const [formData, setFormData] = useState<EmployeeData>({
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

  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchEmployee = async () => {
      try {
        const res = await axios.get(`/api/users/${params.id}`);
        setFormData((prev) => ({
          ...prev,
          ...res.data,
        }));
      } catch (err) {
        console.error(err);
        router.push("/dashboard");
      } finally {
        setLoading(false);
      }
    };
    fetchEmployee();
  }, [params.id, router]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await axios.put(`/api/users/${params.id}`, formData, {
        headers: { 'Content-Type': 'application/json' },
      });
      alert('✅ Employee updated successfully');
      router.push('/dashboard');
    } catch (err) {
      console.error(err);
      alert('❌ Error updating employee');
    }
  };


  if (loading) return <p style={{ textAlign: 'center', marginTop: '100px' }}>Loading...</p>;

  return (
    <div className="edit-container">
      <h2>EDIT EMPLOYEE DETAILS</h2>
      <form onSubmit={handleSubmit} className="grid-form">
        {Object.keys(formData).map((key) => (
          <label key={key}>
            {key.charAt(0).toUpperCase() + key.slice(1)}
            {key === 'gender' ? (
              <select name={key} value={formData[key as keyof EmployeeData]} onChange={handleChange}>
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            ) : key === 'relocate' ? (
              <select name={key} value={formData[key as keyof EmployeeData]} onChange={handleChange}>
                <option value="">Select</option>
                <option value="Yes">Yes</option>
                <option value="No">No</option>
              </select>
            ) : key === 'employmentType' ? (
              <select name={key} value={formData[key as keyof EmployeeData]} onChange={handleChange}>
                <option value="">Select</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Internship">Internship</option>
              </select>
            ) : key === 'dob' || key === 'expectedJoining' ? (
              <input type="date" name={key} value={formData[key as keyof EmployeeData]} onChange={handleChange} />
            ) : key === 'password' ? (
              <input type="password" name={key} value={formData[key as keyof EmployeeData]} onChange={handleChange} />
            ) : ['skills', 'certifications', 'projects', 'achievements', 'address'].includes(key) ? (
              <textarea name={key} value={formData[key as keyof EmployeeData]} onChange={handleChange}></textarea>
            ) : (
              <input
                type="text"
                name={key}
                value={formData[key as keyof EmployeeData]}
                onChange={handleChange}
              />
            )}
          </label>
        ))}

        <div className="button-group">
          <button type="submit" className="save-btn">💾 Save Changes</button>
          <button type="button" className="cancel-btn" onClick={() => router.push('/dashboard')}>❌ Cancel</button>
        </div>
      </form>
    </div>
  );
}
