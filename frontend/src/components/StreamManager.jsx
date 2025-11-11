import React, { useState } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';

const StreamManager = ({ streams, setStreams }) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    url: '',
    position: 0,
    enabled: true,
  });

  const fetchStreams = async () => {
    try {
      const response = await axios.get('/api/streams');
      setStreams(response.data.data);
    } catch (error) {
      toast.error('Failed to fetch streams');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/streams', formData);
      toast.success('Stream added successfully');
      setFormData({ name: '', url: '', position: 0, enabled: true });
      setShowAddForm(false);
      fetchStreams();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to add stream');
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Are you sure you want to delete this stream?')) return;
    
    try {
      await axios.delete(`/api/streams/${id}`);
      toast.success('Stream deleted successfully');
      fetchStreams();
    } catch (error) {
      toast.error('Failed to delete stream');
    }
  };

  const handleTest = async (id) => {
    const loadingToast = toast.loading('Testing stream...');
    try {
      const response = await axios.post(`/api/streams/${id}/test`);
      toast.dismiss(loadingToast);
      if (response.data.data.success) {
        toast.success('Stream is accessible');
      } else {
        toast.error('Stream is not accessible');
      }
    } catch (error) {
      toast.dismiss(loadingToast);
      toast.error('Failed to test stream');
    }
  };

  const toggleEnabled = async (stream) => {
    try {
      await axios.put(`/api/streams/${stream.id}`, {
        ...stream,
        enabled: !stream.enabled,
      });
      toast.success(`Stream ${!stream.enabled ? 'enabled' : 'disabled'}`);
      fetchStreams();
    } catch (error) {
      toast.error('Failed to update stream');
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Stream Management</h2>
        <button 
          onClick={() => setShowAddForm(!showAddForm)}
          style={styles.btnPrimary}
        >
          {showAddForm ? '✕ Cancel' : '+ Add Stream'}
        </button>
      </div>

      {showAddForm && (
        <div style={styles.formCard}>
          <h3 style={styles.formTitle}>Add New Stream</h3>
          <form onSubmit={handleSubmit}>
            <div style={styles.formGrid}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Stream Name *</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Camera 1"
                  required
                  style={styles.input}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Stream URL *</label>
                <input
                  type="text"
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  placeholder="rtmp://example.com/live/stream"
                  required
                  style={styles.input}
                />
                <small style={styles.hint}>Supports: RTMP, RTSP, HLS, HTTP</small>
              </div>

              <div style={styles.formGroup}>
                <label style={styles.label}>Position (0-15) *</label>
                <input
                  type="number"
                  value={formData.position}
                  onChange={(e) => setFormData({ ...formData, position: parseInt(e.target.value) })}
                  min="0"
                  max="15"
                  required
                  style={styles.input}
                />
              </div>

              <div style={styles.formGroup}>
                <label style={styles.checkboxLabel}>
                  <input
                    type="checkbox"
                    checked={formData.enabled}
                    onChange={(e) => setFormData({ ...formData, enabled: e.target.checked })}
                    style={styles.checkbox}
                  />
                  <span>Enable stream</span>
                </label>
              </div>
            </div>

            <div style={styles.formActions}>
              <button type="submit" style={styles.btnSuccess}>
                Add Stream
              </button>
              <button 
                type="button" 
                onClick={() => setShowAddForm(false)}
                style={styles.btnSecondary}
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      <div style={styles.streamList}>
        {streams.length === 0 ? (
          <div style={styles.emptyState}>
            <div style={styles.emptyIcon}>📹</div>
            <h3 style={styles.emptyTitle}>No streams yet</h3>
            <p style={styles.emptyText}>Add your first stream to get started</p>
          </div>
        ) : (
          streams.map(stream => (
            <div key={stream.id} style={styles.streamCard}>
              <div style={styles.streamHeader}>
                <div style={styles.streamInfo}>
                  <h4 style={styles.streamName}>{stream.name}</h4>
                  <p style={styles.streamUrl}>{stream.url}</p>
                  <div style={styles.streamMeta}>
                    <span style={styles.metaItem}>Position: {stream.position}</span>
                    {stream.stats?.resolution && (
                      <span style={styles.metaItem}>
                        Resolution: {stream.stats.resolution}
                      </span>
                    )}
                  </div>
                </div>
                <div style={styles.streamBadges}>
                  <span style={{
                    ...styles.badge,
                    background: stream.enabled ? '#10b981' : '#6b7280'
                  }}>
                    {stream.enabled ? 'Enabled' : 'Disabled'}
                  </span>
                  {stream.health && (
                    <span style={{
                      ...styles.badge,
                      background: stream.health === 'healthy' ? '#10b981' : 
                                stream.health === 'unhealthy' ? '#ef4444' : '#6b7280'
                    }}>
                      {stream.health}
                    </span>
                  )}
                </div>
              </div>

              <div style={styles.streamActions}>
                <button
                  onClick={() => handleTest(stream.id)}
                  style={styles.btnAction}
                  title="Test stream"
                >
                  🔍 Test
                </button>
                <button
                  onClick={() => toggleEnabled(stream)}
                  style={styles.btnAction}
                  title={stream.enabled ? 'Disable' : 'Enable'}
                >
                  {stream.enabled ? '⏸️ Disable' : '▶️ Enable'}
                </button>
                <button
                  onClick={() => handleDelete(stream.id)}
                  style={styles.btnDanger}
                  title="Delete stream"
                >
                  🗑️ Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '30px',
  },
  title: {
    fontSize: '28px',
    fontWeight: '700',
    color: 'white',
  },
  btnPrimary: {
    padding: '12px 24px',
    background: '#2563eb',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
  formCard: {
    background: '#374151',
    borderRadius: '12px',
    padding: '24px',
    marginBottom: '30px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
  },
  formTitle: {
    fontSize: '20px',
    fontWeight: '600',
    marginBottom: '20px',
    color: 'white',
  },
  formGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
    gap: '20px',
    marginBottom: '20px',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  label: {
    fontSize: '14px',
    fontWeight: '500',
    color: '#d1d5db',
  },
  input: {
    padding: '10px',
    background: '#1f2937',
    border: '1px solid #4b5563',
    borderRadius: '6px',
    color: 'white',
    fontSize: '14px',
  },
  hint: {
    fontSize: '12px',
    color: '#9ca3af',
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    color: '#d1d5db',
    cursor: 'pointer',
  },
  checkbox: {
    width: '18px',
    height: '18px',
    cursor: 'pointer',
  },
  formActions: {
    display: 'flex',
    gap: '12px',
  },
  btnSuccess: {
    padding: '10px 20px',
    background: '#10b981',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  btnSecondary: {
    padding: '10px 20px',
    background: '#4b5563',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '14px',
    fontWeight: '600',
    cursor: 'pointer',
  },
  streamList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  streamCard: {
    background: '#374151',
    borderRadius: '12px',
    padding: '20px',
    boxShadow: '0 4px 6px rgba(0, 0, 0, 0.3)',
  },
  streamHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'start',
    marginBottom: '16px',
  },
  streamInfo: {
    flex: 1,
  },
  streamName: {
    fontSize: '18px',
    fontWeight: '600',
    color: 'white',
    marginBottom: '8px',
  },
  streamUrl: {
    fontSize: '14px',
    color: '#9ca3af',
    marginBottom: '8px',
    wordBreak: 'break-all',
  },
  streamMeta: {
    display: 'flex',
    gap: '16px',
    flexWrap: 'wrap',
  },
  metaItem: {
    fontSize: '12px',
    color: '#d1d5db',
  },
  streamBadges: {
    display: 'flex',
    gap: '8px',
  },
  badge: {
    padding: '4px 12px',
    borderRadius: '12px',
    fontSize: '12px',
    fontWeight: '600',
    color: 'white',
  },
  streamActions: {
    display: 'flex',
    gap: '8px',
    flexWrap: 'wrap',
  },
  btnAction: {
    padding: '8px 16px',
    background: '#4b5563',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '13px',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background 0.2s',
  },
  btnDanger: {
    padding: '8px 16px',
    background: '#ef4444',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    fontSize: '13px',
    fontWeight: '500',
    cursor: 'pointer',
  },
  emptyState: {
    textAlign: 'center',
    padding: '60px 20px',
  },
  emptyIcon: {
    fontSize: '64px',
    marginBottom: '16px',
  },
  emptyTitle: {
    fontSize: '24px',
    fontWeight: '600',
    color: 'white',
    marginBottom: '8px',
  },
  emptyText: {
    fontSize: '16px',
    color: '#9ca3af',
  },
};

export default StreamManager;
