import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { journalAPI } from '../services';
import { FiFileText, FiEdit, FiTrash2, FiPlus } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const Journal = () => {
  const { user } = useAuth();
  const [journals, setJournals] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    class: '',
    time: '',
    location: '',
    description: ''
  });

  useEffect(() => {
    fetchJournals();
  }, []);

  const fetchJournals = async () => {
    setLoading(true);
    try {
      const response = await journalAPI.getMyJournals();
      setJournals(response.data);
    } catch (err) {
      setError('Gagal memuat jurnal');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!formData.class || !formData.time || !formData.location || !formData.description) {
      setError('Semua field harus diisi');
      return;
    }

    try {
      if (editingId) {
        await journalAPI.updateJournal(editingId, formData);
        setSuccess('Jurnal berhasil diperbarui!');
      } else {
        await journalAPI.createJournal(formData);
        setSuccess('Jurnal berhasil ditambahkan!');
      }
      setFormData({ class: '', time: '', location: '', description: '' });
      setShowForm(false);
      setEditingId(null);
      fetchJournals();
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menyimpan jurnal');
    }
  };

  const handleEdit = (journal) => {
    setFormData({
      class: journal.class,
      time: journal.time,
      location: journal.location,
      description: journal.description
    });
    setEditingId(journal._id);
    setShowForm(true);
  };

  const handleDelete = async (journalId) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus jurnal ini?')) {
      try {
        await journalAPI.deleteJournal(journalId);
        setSuccess('Jurnal berhasil dihapus!');
        fetchJournals();
      } catch (err) {
        setError('Gagal menghapus jurnal');
      }
    }
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ class: '', time: '', location: '', description: '' });
  };

  return (
    <div>
      <Navbar />
      <div className="main-container">
        <Sidebar />
        <div className="content">
          <div className="card">
            <div style={styles.header}>
              <div className="card-header">
                <FiFileText style={{ marginRight: '0.5rem', display: 'inline' }} />
                Jurnal Mengajar
              </div>
              <button
                onClick={() => setShowForm(true)}
                className="btn btn-primary"
                disabled={showForm}
              >
                <FiPlus /> Tambah Jurnal
              </button>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            {showForm && (
              <div style={styles.formContainer}>
                <h3>
                  {editingId ? 'Edit Jurnal' : 'Tambah Jurnal Baru'}
                </h3>
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Kelas</label>
                    <input
                      type="text"
                      name="class"
                      value={formData.class}
                      onChange={handleChange}
                      placeholder="Contoh: 10A, 11B"
                      required
                    />
                  </div>

                  <div style={styles.twoColumn}>
                    <div className="form-group">
                      <label>Waktu Mengajar</label>
                      <input
                        type="text"
                        name="time"
                        value={formData.time}
                        onChange={handleChange}
                        placeholder="Contoh: 07:00 - 08:30"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Lokasi Kelas</label>
                      <input
                        type="text"
                        name="location"
                        value={formData.location}
                        onChange={handleChange}
                        placeholder="Contoh: Ruang A1"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Deskripsi Pembelajaran Hari Ini</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleChange}
                      placeholder="Jelaskan materi dan aktivitas pembelajaran..."
                      required
                    />
                  </div>

                  <div style={styles.buttonGroup}>
                    <button type="submit" className="btn btn-primary">
                      {editingId ? 'Update Jurnal' : 'Simpan Jurnal'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-outline"
                      onClick={handleCancel}
                    >
                      Batal
                    </button>
                  </div>
                </form>
              </div>
            )}

            {loading ? (
              <div style={styles.loadingText}>Memuat jurnal...</div>
            ) : journals.length === 0 ? (
              <div style={styles.emptyText}>Belum ada jurnal yang dibuat</div>
            ) : (
              <div style={styles.journalList}>
                {journals.map((journal) => (
                  <div key={journal._id} style={styles.journalCard}>
                    <div style={styles.journalHeader}>
                      <h4>{journal.class}</h4>
                      <span style={styles.date}>
                        {new Date(journal.date).toLocaleDateString('id-ID')}
                      </span>
                    </div>
                    <p><strong>Waktu:</strong> {journal.time}</p>
                    <p><strong>Lokasi:</strong> {journal.location}</p>
                    <p><strong>Deskripsi:</strong> {journal.description}</p>
                    <div style={styles.actions}>
                      <button
                        onClick={() => handleEdit(journal)}
                        className="btn btn-primary"
                        style={styles.smallBtn}
                      >
                        <FiEdit /> Edit
                      </button>
                      <button
                        onClick={() => handleDelete(journal._id)}
                        className="btn btn-danger"
                        style={styles.smallBtn}
                      >
                        <FiTrash2 /> Hapus
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem'
  },
  formContainer: {
    background: '#f9fafb',
    border: '1px solid #e5e7eb',
    borderRadius: '0.5rem',
    padding: '1.5rem',
    marginBottom: '2rem'
  },
  twoColumn: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '1rem'
  },
  buttonGroup: {
    display: 'flex',
    gap: '1rem'
  },
  journalList: {
    display: 'grid',
    gap: '1rem'
  },
  journalCard: {
    background: '#f9fafb',
    border: '1px solid #e5e7eb',
    borderRadius: '0.5rem',
    padding: '1.5rem'
  },
  journalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '1rem',
    borderBottom: '1px solid #e5e7eb',
    paddingBottom: '1rem'
  },
  date: {
    fontSize: '0.85rem',
    color: '#6b7280'
  },
  actions: {
    display: 'flex',
    gap: '0.5rem',
    marginTop: '1rem'
  },
  smallBtn: {
    fontSize: '0.85rem',
    padding: '0.4rem 0.8rem'
  },
  loadingText: {
    textAlign: 'center',
    padding: '2rem',
    color: '#6b7280'
  },
  emptyText: {
    textAlign: 'center',
    padding: '2rem',
    color: '#9ca3af'
  }
};

export default Journal;
