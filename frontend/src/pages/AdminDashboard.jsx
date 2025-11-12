import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import toast from 'react-hot-toast';
import { FaUsers, FaVideo, FaChartLine, FaPlus, FaTrash, FaEdit, FaSignOutAlt } from 'react-icons/fa';

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [streams, setStreams] = useState([]);
  const [stats, setStats] = useState({ totalUsers: 0, totalStreams: 0, activeStreams: 0 });
  const [showAddUser, setShowAddUser] = useState(false);
  const [newUser, setNewUser] = useState({ username: '', email: '', password: '', role: 'client' });

  useEffect(() => {
    const token = localStorage.getItem('token');
    const storedUser = JSON.parse(localStorage.getItem('user') || '{}');
    
    if (!token || storedUser.role !== 'admin') {
      toast.error('Admin access required');
      navigate('/login');
      return;
    }

    setUser(storedUser);
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

    fetchUsers();
    fetchStreams();
  }, [navigate]);

  const fetchUsers = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/auth/users');
      setUsers(response.data.data);
      setStats(prev => ({ ...prev, totalUsers: response.data.data.length }));
    } catch (error) {
      toast.error('Failed to fetch users');
    }
  };

  const fetchStreams = async () => {
    try {
      const response = await axios.get('http://localhost:3000/api/streams');
      setStreams(response.data.data);
      const activeCount = response.data.data.filter(s => s.enabled).length;
      setStats(prev => ({
        ...prev,
        totalStreams: response.data.data.length,
        activeStreams: activeCount,
      }));
    } catch (error) {
      console.error('Failed to fetch streams');
    }
  };

  const handleAddUser = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:3000/api/auth/register', newUser);
      toast.success('User created successfully');
      setShowAddUser(false);
      setNewUser({ username: '', email: '', password: '', role: 'client' });
      fetchUsers();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create user');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    
    try {
      await axios.delete(`http://localhost:3000/api/auth/users/${userId}`);
      toast.success('User deleted successfully');
      fetchUsers();
    } catch (error) {
      toast.error('Failed to delete user');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
    toast.success('Logged out successfully');
  };

  return (
    <div style={styles.container}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.headerLeft}>
          <h1 style={styles.headerTitle}>🎬 Admin Dashboard</h1>
          <p style={styles.headerSubtitle}>Manage users, streams, and monitor system</p>
        </div>
        <div style={styles.headerRight}>
          <div style={styles.adminInfo}>
            <span style={styles.adminName}>{user?.username}</span>
            <span style={styles.adminRole}>Administrator</span>
          </div>
          <button onClick={handleLogout} style={styles.logoutButton}>
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div style={styles.statsContainer}>
        <div style={styles.statCard}>
          <FaUsers style={{ ...styles.statIcon, color: '#3b82f6' }} />
          <div>
            <div style={styles.statValue}>{stats.totalUsers}</div>
            <div style={styles.statLabel}>Total Users</div>
          </div>
        </div>
        <div style={styles.statCard}>
          <FaVideo style={{ ...styles.statIcon, color: '#10b981' }} />
          <div>
            <div style={styles.statValue}>{stats.totalStreams}</div>
            <div style={styles.statLabel}>Total Streams</div>
          </div>
        </div>
        <div style={styles.statCard}>
          <FaChartLine style={{ ...styles.statIcon, color: '#f59e0b' }} />
          <div>
            <div style={styles.statValue}>{stats.activeStreams}</div>
            <div style={styles.statLabel}>Active Streams</div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div style={styles.content}>
        {/* User Management Section */}
        <div style={styles.section}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>User Management</h2>
            <button onClick={() => setShowAddUser(true)} style={styles.addButton}>
              <FaPlus /> Add User
            </button>
          </div>

          <div style={styles.table}>
            <div style={styles.tableHeader}>
              <div style={styles.tableCell}>Username</div>
              <div style={styles.tableCell}>Email</div>
              <div style={styles.tableCell}>Role</div>
              <div style={styles.tableCell}>Status</div>
              <div style={styles.tableCell}>Actions</div>
            </div>
            {users.map(u => (
              <div key={u.id} style={styles.tableRow}>
                <div style={styles.tableCell}>{u.username}</div>
                <div style={styles.tableCell}>{u.email}</div>
                <div style={styles.tableCell}>
                  <span style={{
                    ...styles.roleBadge,
                    background: u.role === 'admin' ? '#dc2626' : '#3b82f6',
                  }}>
                    {u.role}
                  </span>
                </div>
                <div style={styles.tableCell}>
                  <span style={{
                    ...styles.statusBadge,
                    background: u.isActive ? '#10b981' : '#6b7280',
                  }}>
                    {u.isActive ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <div style={styles.tableCell}>
                  {u.id !== user?.id && (
                    <button
                      onClick={() => handleDeleteUser(u.id)}
                      style={styles.deleteButton}
                    >
                      <FaTrash /> Delete
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Stream Management Section */}
        <div style={styles.section}>
          <div style={styles.sectionHeader}>
            <h2 style={styles.sectionTitle}>Stream Management</h2>
            <button onClick={fetchStreams} style={styles.refreshButton}>
              🔄 Refresh Streams
            </button>
          </div>

          <div style={styles.streamGrid}>
            {streams.length === 0 ? (
              <div style={styles.emptyState}>
                <p style={styles.emptyText}>No streams found</p>
                <button onClick={fetchStreams} style={styles.retryButton}>
                  Retry Loading
                </button>
              </div>
            ) : (
              streams.map(stream => (
                <div key={stream.id} style={styles.streamCard}>
                  <div style={styles.streamHeader}>
                    <div style={styles.streamName}>{stream.name}</div>
                    <span style={{
                      ...styles.statusBadge,
                      background: stream.enabled ? '#10b981' : '#6b7280',
                    }}>
                      {stream.enabled ? 'Enabled' : 'Disabled'}
                    </span>
                  </div>
                  <div style={styles.streamUrl}>{stream.url}</div>
                  <div style={styles.streamMeta}>
                    <span>Position: {stream.position}</span>
                    <span>Type: {stream.type || 'HLS'}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Add User Modal */}
      {showAddUser && (
        <div style={styles.modalOverlay} onClick={() => setShowAddUser(false)}>
          <div style={styles.modal} onClick={e => e.stopPropagation()}>
            <h2 style={styles.modalTitle}>Add New User</h2>
            <form onSubmit={handleAddUser} style={styles.form}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Username</label>
                <input
                  type="text"
                  value={newUser.username}
                  onChange={e => setNewUser({ ...newUser, username: e.target.value })}
                  style={styles.input}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Email</label>
                <input
                  type="email"
                  value={newUser.email}
                  onChange={e => setNewUser({ ...newUser, email: e.target.value })}
                  style={styles.input}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Password</label>
                <input
                  type="password"
                  value={newUser.password}
                  onChange={e => setNewUser({ ...newUser, password: e.target.value })}
                  style={styles.input}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Role</label>
                <select
                  value={newUser.role}
                  onChange={e => setNewUser({ ...newUser, role: e.target.value })}
                  style={styles.input}
                >
                  <option value="client">Client</option>
                  <option value="admin">Admin</option>
                </select>
              </div>
              <div style={styles.modalActions}>
                <button type="button" onClick={() => setShowAddUser(false)} style={styles.cancelButton}>
                  Cancel
                </button>
                <button type="submit" style={styles.submitButton}>
                  Create User
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    background: '#0f172a',
    padding: '24px',
  },
  header: {
    background: '#1e293b',
    borderRadius: '12px',
    padding: '24px',
    marginBottom: '24px',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerLeft: {},
  headerTitle: {
    fontSize: '28px',
    fontWeight: '700',
    color: 'white',
    margin: '0 0 4px 0',
  },
  headerSubtitle: {
    fontSize: '14px',
    color: '#64748b',
    margin: 0,
  },
  headerRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  adminInfo: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-end',
  },
  adminName: {
    fontSize: '14px',
    fontWeight: '600',
    color: 'white',
  },
  adminRole: {
    fontSize: '12px',
    color: '#64748b',
  },
  logoutButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 16px',
    background: '#dc2626',
    border: 'none',
    borderRadius: '8px',
    color: 'white',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  statsContainer: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '24px',
    marginBottom: '24px',
  },
  statCard: {
    background: '#1e293b',
    borderRadius: '12px',
    padding: '24px',
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
  },
  statIcon: {
    fontSize: '32px',
  },
  statValue: {
    fontSize: '32px',
    fontWeight: '700',
    color: 'white',
  },
  statLabel: {
    fontSize: '14px',
    color: '#64748b',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  section: {
    background: '#1e293b',
    borderRadius: '12px',
    padding: '24px',
  },
  sectionHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '24px',
  },
  sectionTitle: {
    fontSize: '20px',
    fontWeight: '600',
    color: 'white',
    margin: 0,
  },
  addButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    padding: '10px 16px',
    background: '#3b82f6',
    border: 'none',
    borderRadius: '8px',
    color: 'white',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  table: {
    display: 'flex',
    flexDirection: 'column',
  },
  tableHeader: {
    display: 'grid',
    gridTemplateColumns: '1fr 1.5fr 1fr 1fr 1fr',
    padding: '12px 16px',
    background: '#334155',
    borderRadius: '8px',
    marginBottom: '8px',
  },
  tableRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1.5fr 1fr 1fr 1fr',
    padding: '16px',
    background: '#0f172a',
    borderRadius: '8px',
    marginBottom: '8px',
    alignItems: 'center',
  },
  tableCell: {
    fontSize: '14px',
    color: '#cbd5e1',
  },
  roleBadge: {
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600',
    color: 'white',
    display: 'inline-block',
  },
  statusBadge: {
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600',
    color: 'white',
    display: 'inline-block',
  },
  deleteButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    padding: '6px 12px',
    background: '#dc2626',
    border: 'none',
    borderRadius: '6px',
    color: 'white',
    fontSize: '12px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  streamGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
    gap: '16px',
  },
  streamCard: {
    background: '#0f172a',
    border: '1px solid #334155',
    borderRadius: '8px',
    padding: '16px',
  },
  streamHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '8px',
  },
  streamName: {
    fontSize: '16px',
    fontWeight: '600',
    color: 'white',
  },
  streamUrl: {
    fontSize: '12px',
    color: '#64748b',
    marginBottom: '12px',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
    whiteSpace: 'nowrap',
  },
  streamMeta: {
    display: 'flex',
    gap: '16px',
    fontSize: '12px',
    color: '#94a3b8',
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    background: 'rgba(0, 0, 0, 0.8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1000,
  },
  modal: {
    background: '#1e293b',
    borderRadius: '12px',
    padding: '32px',
    width: '100%',
    maxWidth: '500px',
  },
  modalTitle: {
    fontSize: '24px',
    fontWeight: '700',
    color: 'white',
    margin: '0 0 24px 0',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '14px',
    fontWeight: '600',
    color: '#cbd5e1',
  },
  input: {
    padding: '12px 16px',
    background: '#334155',
    border: '1px solid #475569',
    borderRadius: '8px',
    color: 'white',
    fontSize: '14px',
    outline: 'none',
  },
  modalActions: {
    display: 'flex',
    gap: '12px',
    marginTop: '8px',
  },
  cancelButton: {
    flex: 1,
    padding: '12px',
    background: '#475569',
    border: 'none',
    borderRadius: '8px',
    color: 'white',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  submitButton: {
    flex: 1,
    padding: '12px',
    background: '#3b82f6',
    border: 'none',
    borderRadius: '8px',
    color: 'white',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  refreshButton: {
    padding: '8px 16px',
    background: '#3b82f6',
    border: 'none',
    borderRadius: '8px',
    color: 'white',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  emptyState: {
    gridColumn: '1 / -1',
    textAlign: 'center',
    padding: '60px 20px',
    background: '#1e293b',
    borderRadius: '12px',
  },
  emptyText: {
    fontSize: '18px',
    color: '#94a3b8',
    marginBottom: '20px',
  },
  retryButton: {
    padding: '12px 24px',
    background: '#3b82f6',
    border: 'none',
    borderRadius: '8px',
    color: 'white',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
  },
};

export default AdminDashboard;
