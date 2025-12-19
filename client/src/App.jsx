import { useState, useEffect } from 'react';
import axios from 'axios';
import { Toaster, toast } from 'react-hot-toast';
import {
  Users,
  Plus,
  Search,
  Edit2,
  Trash2,
  Save,
  X,
  Briefcase,
  DollarSign,
  Mail,
  User
} from 'lucide-react';
import './APP.css'; // Just in case, but index.css covers most styles.

// Configure axios base URL
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL
});

function App() {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  // Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    position: '',
    salary: ''
  });

  const [editingId, setEditingId] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch Employees
  const fetchEmployees = async () => {
    try {
      const response = await api.get('/employees');
      setEmployees(response.data);
      setLoading(false);
    } catch (error) {
      console.error(error);
      toast.error('Failed to fetch employees');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Handle Input Change
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Handle Submit (Create or Update)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Basic Validation
    if (!formData.name || !formData.email || !formData.position || !formData.salary) {
      toast.error('Please fill in all fields');
      setIsSubmitting(false);
      return;
    }

    try {
      if (editingId) {
        // Update
        await api.put(`/employees/${editingId}`, formData);
        toast.success('Employee updated successfully');
      } else {
        // Create
        await api.post('/employees', formData);
        toast.success('Employee added successfully');
      }

      // Reset Form and Refresh List
      setFormData({ name: '', email: '', position: '', salary: '' });
      setEditingId(null);
      fetchEmployees();
    } catch (error) {
      console.error(error);
      toast.error(editingId ? 'Failed to update employee' : 'Failed to add employee');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Handle Edit Click
  const handleEdit = (employee) => {
    setFormData({
      name: employee.name,
      email: employee.email,
      position: employee.position,
      salary: employee.salary
    });
    setEditingId(employee.id);
    // Scroll to top on mobile
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Cancel Edit
  const handleCancelEdit = () => {
    setFormData({ name: '', email: '', position: '', salary: '' });
    setEditingId(null);
  };

  // Handle Delete
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this employee?')) return;

    try {
      await api.delete(`/employees/${id}`);
      toast.success('Employee deleted successfully');
      fetchEmployees();
    } catch (error) {
      console.error(error);
      toast.error('Failed to delete employee');
    }
  };

  // Filter Employees
  const filteredEmployees = employees.filter(emp =>
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.position.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="container animate-fade-in">
      <Toaster position="top-right" toastOptions={{
        style: {
          background: '#1e293b',
          color: '#fff',
          border: '1px solid rgba(255,255,255,0.1)'
        }
      }} />

      <header style={{ marginBottom: '3rem', textAlign: 'center' }}>
        <h1 style={{
          fontSize: '2.5rem',
          background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          marginBottom: '0.5rem',
          fontWeight: '800'
        }}>
          Employee Management
        </h1>
        <p style={{ color: 'var(--text-secondary)' }}>
          Manage your team seamlessly with our premium dashboard.
        </p>
      </header>

      <div className="grid-layout">
        {/* Left Column: Form */}
        <div className="glass-panel" style={{ padding: '2rem', position: 'sticky', top: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
            <div style={{
              background: editingId ? 'var(--accent-secondary)' : 'var(--accent-primary)',
              padding: '0.5rem',
              borderRadius: '0.5rem'
            }}>
              {editingId ? <Edit2 size={20} color="white" /> : <Plus size={20} color="white" />}
            </div>
            <h2 style={{ fontSize: '1.25rem', fontWeight: '600' }}>
              {editingId ? 'Edit Employee' : 'Add New Employee'}
            </h2>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="John Doe"
                  style={{ paddingLeft: '2.8rem' }}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="john@example.com"
                  style={{ paddingLeft: '2.8rem' }}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Position</label>
              <div style={{ position: 'relative' }}>
                <Briefcase size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input
                  type="text"
                  name="position"
                  value={formData.position}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Software Engineer"
                  style={{ paddingLeft: '2.8rem' }}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Annual Salary ($)</label>
              <div style={{ position: 'relative' }}>
                <DollarSign size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input
                  type="number"
                  name="salary"
                  value={formData.salary}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="85000"
                  style={{ paddingLeft: '2.8rem' }}
                />
              </div>
            </div>

            <div style={{ display: 'flex', gap: '1rem', marginTop: '2rem' }}>
              <button
                type="submit"
                className="btn btn-primary"
                style={{ flex: 1 }}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Saving...' : (editingId ? 'Update Employee' : 'Add Employee')}
              </button>

              {editingId && (
                <button
                  type="button"
                  onClick={handleCancelEdit}
                  className="btn"
                  style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--text-primary)' }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Right Column: List */}
        <div>
          <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '1.5rem',
            flexWrap: 'wrap',
            gap: '1rem'
          }}>
            <h2 style={{ fontSize: '1.5rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Users color="var(--accent-primary)" />
              Employee List
              <span style={{
                fontSize: '0.875rem',
                background: 'rgba(59, 130, 246, 0.2)',
                color: 'var(--accent-primary)',
                padding: '0.25rem 0.75rem',
                borderRadius: '1rem'
              }}>
                {employees.length}
              </span>
            </h2>

            <div style={{ position: 'relative', width: '100%', maxWidth: '300px' }}>
              <Search size={18} style={{ position: 'absolute', left: '1rem', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
              <input
                type="text"
                placeholder="Search employees..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="form-input"
                style={{ paddingLeft: '2.8rem' }}
              />
            </div>
          </div>

          <div className="glass-panel" style={{ padding: '0', overflow: 'hidden' }}>
            {loading ? (
              <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                Loading employees...
              </div>
            ) : filteredEmployees.length === 0 ? (
              <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                No employees found. Add one to get started!
              </div>
            ) : (
              <div className="table-container">
                <table>
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Detail</th>
                      <th>Salary</th>
                      <th style={{ textAlign: 'right' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredEmployees.map((emp) => (
                      <tr key={emp.id}>
                        <td>
                          <div style={{ fontWeight: '600' }}>{emp.name}</div>
                        </td>
                        <td>
                          <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{emp.email}</div>
                          <div style={{ fontSize: '0.85rem', color: 'var(--accent-primary)', marginTop: '0.2rem' }}>{emp.position}</div>
                        </td>
                        <td>
                          <div style={{ fontWeight: '500' }}>
                            ${Number(emp.salary).toLocaleString()}
                          </div>
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <div style={{ display: 'flex', gap: '0.5rem', justifyContent: 'flex-end' }}>
                            <button
                              onClick={() => handleEdit(emp)}
                              className="btn-icon"
                              title="Edit"
                            >
                              <Edit2 size={18} />
                            </button>
                            <button
                              onClick={() => handleDelete(emp.id)}
                              className="btn-icon"
                              style={{ color: 'var(--danger)' }}
                              title="Delete"
                            >
                              <Trash2 size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
