'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useState, useMemo } from 'react';
import axios from 'axios'; 
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import './dashboard.css';

interface EmployeeData {
  id: string;
  name: string;
  email: string;
  phone: string;
  jobRole: string;
  department: string;
  location: string;
  experience: string;
}

interface ChartData {
  role: string;
  count: number;
}

interface DashboardAPIResponse {
  tableData: EmployeeData[];
  chartData: ChartData[];
}

export default function DashboardPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [employees, setEmployees] = useState<EmployeeData[]>([]);
  const [chartData, setChartData] = useState<ChartData[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('All');
  const [currentPage, setCurrentPage] = useState(1);
  const rowsPerPage = 7;

  const [editId, setEditId] = useState<string | null>(null);
  const [showEditSuccess, setShowEditSuccess] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [modalMessage, setModalMessage] = useState('');

  const [pageReady, setPageReady] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get<DashboardAPIResponse>('/api/dashboard', {
          withCredentials: true, // same as fetch credentials: 'include'
        });

        setEmployees(res.data.tableData || []);
        setChartData(res.data.chartData || []);
        setLoading(false);
        setTimeout(() => setPageReady(true), 50);
      } catch (error: any) {
        console.error('Dashboard fetch error:', error);
        if (error.response?.status === 401) {
          router.push('/login');
        } else {
          router.push('/login');
        }
      }
    };
    fetchData();
    const params = new URLSearchParams(window.location.search);
    if (params.get('editSuccess') === 'true') {
      setShowEditSuccess(true);
      setTimeout(() => setShowEditSuccess(false), 2000);
    }
  }, [router]);

  const locations = useMemo(() => ['All', ...new Set(employees.map(emp => emp.location))], [employees]);

  const filteredData = useMemo(() => {
    return employees
      .filter(emp => locationFilter === 'All' || emp.location === locationFilter)
      .filter(emp =>
        Object.values(emp).some(val =>
          String(val).toLowerCase().includes(searchTerm.toLowerCase())
        )
      );
  }, [employees, searchTerm, locationFilter]);

  const paginatedData = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return filteredData.slice(start, start + rowsPerPage);
  }, [filteredData, currentPage]);

  const totalPages = Math.ceil(filteredData.length / rowsPerPage);

  const confirmDelete = (id: string) => {
    setDeleteId(id);
    setModalMessage('Are you sure you want to delete this employee?');
    setShowModal(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deleteId) return;
    try {
      const res = await fetch(`/api/dashboard?id=${deleteId}`, { method: 'DELETE', credentials: 'include' });
      if (!res.ok) throw new Error('Failed to delete');
      setEmployees(prev => prev.filter(emp => emp.id !== deleteId));
      setModalMessage('Employee deleted successfully');
      setDeleteId(null);
      setTimeout(() => setShowModal(false), 2000);
    } catch (err) {
      console.error(err);
      setModalMessage('Error deleting employee');
      setTimeout(() => setShowModal(false), 2000);
    }
  };

  const handleEdit = (id: string) => {
    setEditId(id);
    setModalMessage('Are you sure you want to edit this employee?');
    setShowModal(true);
  };

  const handleEditConfirm = () => {
    if (!editId) return;
    router.push(`/dashboard/edit/${editId}`);
    setShowModal(false);
    setEditId(null);
  };

  const handleCancel = () => {
    setShowModal(false);
    setDeleteId(null);
    setEditId(null);
  };

  if (loading) return <p style={{ textAlign: 'center', marginTop: '100px' }}>Loading data...</p>;

  const COLORS = ['#4A90E2', '#50E3C2', '#7ED6FF', '#FF7E67', '#FFD93D', '#6A5ACD'];

  return (
    <>
      <div className={`dashboard ${pageReady ? 'page-ready' : ''}`}>

        {/* Charts Grid */}
        <div className="charts-grid">
          <div className="chart-card" onClick={(e) => e.stopPropagation()}>
            <h2>Employees by Role</h2>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
                <XAxis dataKey="role" tick={{ fontSize: 12, fontWeight: 600 }} />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="count" fill="#4A90E2" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card">
            <h2>Role Trends</h2>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
                <XAxis dataKey="role" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="count" stroke="#50E3C2" strokeWidth={3} dot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card">
            <h2>Role Distribution</h2>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={chartData} dataKey="count" nameKey="role" cx="50%" cy="50%" outerRadius={80} label>
                  {chartData.map((_, index) => (
                    <Cell key={index} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="chart-card">
            <h2>Employee Growth</h2>
            <ResponsiveContainer width="100%" height={250}>
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#7ED6FF" stopOpacity={0.8} />
                    <stop offset="95%" stopColor="#7ED6FF" stopOpacity={0.2} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ccc" />
                <XAxis dataKey="role" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="count" stroke="#7ED6FF" fill="url(#colorCount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Search & Location Filter above Table */}
        <div className="dashboard-filters" style={{ display: 'flex', gap: '15px', margin: '20px 0' }}>
          <input
            type="text"
            placeholder="Search employees..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
            style={{ padding: '6px 10px', width: '140px' }}
          />
          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
            className="location-dropdown"
            style={{ padding: '8px' }}
          >
            {locations.map(loc => (
              <option key={loc} value={loc}>{loc}</option>
            ))}
          </select>
        </div>

        {/* Employee Table */}
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Job Role</th>
              <th>Department</th>
              <th>Location</th>
              <th>Experience</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.map(emp => (
              <tr key={emp.id}>
                <td>{emp.id}</td>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.phone}</td>
                <td>{emp.jobRole}</td>
                <td>{emp.department}</td>
                <td>{emp.location}</td>
                <td>{emp.experience}</td>
                <td>
                  <button className="btn-edit" onClick={() => handleEdit(emp.id)} style={{ marginRight: '5px' }}>Edit</button>
                  <button className="btn-delete" onClick={() => confirmDelete(emp.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Pagination Controls - moved below the table */}
        <div className="pagination" style={{ marginTop: '15px', textAlign: 'center', display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '10px' }}>
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
          >
            Prev
          </button>

          <span>Page {currentPage} of {totalPages}</span>

          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </div>

        {/* Confirm/Delete Modal */}
        {showModal && (
          <div className="modal-overlay">
            <div className="modal-box">
              <p>{modalMessage}</p>
              {(deleteId || editId) && (
                <div className="modal-buttons">
                  {deleteId && <button onClick={handleDeleteConfirm}>Yes</button>}
                  {editId && <button onClick={handleEditConfirm}>Yes</button>}
                  <button onClick={handleCancel}>No</button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Success Modal */}
      {showEditSuccess && (
        <div className="modal-overlay">
          <div className="modal-box">
            <p>Changes made successfully!</p>
          </div>
        </div>
      )}
    </>
  );
}
