import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { gradeAPI } from '../services';
import { FiBarChart2, FiEdit, FiTrash2, FiPlus } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const Grades = () => {
  const { user } = useAuth();
  const [grades, setGrades] = useState([]);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [formData, setFormData] = useState({
    studentId: '',
    subject: '',
    gradeType: 'daily',
    score: '',
    notes: ''
  });

  useEffect(() => {
    fetchGrades();
  }, []);

  const fetchGrades = async () => {
    setLoading(true);
    try {
      let response;
      if (user?.role === 'guru') {
        // For teachers, we'd need to fetch students of their class
        response = await gradeAPI.getClassGrades({ class: user.class });
      } else {
        response = await gradeAPI.getMyGrades();
      }
      setGrades(response.data);
    } catch (err) {
      setError('Gagal memuat nilai');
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

    if (!formData.studentId || !formData.subject || !formData.score) {
      setError('Semua field harus diisi');
      return;
    }

    try {
      if (editingId) {
        await gradeAPI.updateGrade(editingId, {
          score: parseInt(formData.score),
          notes: formData.notes
        });
        setSuccess('Nilai berhasil diperbarui!');
      } else {
        await gradeAPI.createGrade({
          studentId: formData.studentId,
          subject: formData.subject,
          gradeType: formData.gradeType,
          score: parseInt(formData.score),
          notes: formData.notes
        });
        setSuccess('Nilai berhasil ditambahkan!');
      }
      setFormData({ studentId: '', subject: '', gradeType: 'daily', score: '', notes: '' });
      setShowForm(false);
      setEditingId(null);
      fetchGrades();
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal menyimpan nilai');
    }
  };

  const handleEdit = (grade) => {
    setFormData({
      studentId: grade.studentId._id,
      subject: grade.subject,
      gradeType: grade.gradeType,
      score: grade.score,
      notes: grade.notes || ''
    });
    setEditingId(grade._id);
    setShowForm(true);
  };

  const handleDelete = async (gradeId) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus nilai ini?')) {
      try {
        await gradeAPI.deleteGrade(gradeId);
        setSuccess('Nilai berhasil dihapus!');
        fetchGrades();
      } catch (err) {
        setError('Gagal menghapus nilai');
      }
    }
  };

  const getGradeTypeLabel = (type) => {
    const labels = {
      'daily': 'Harian',
      'quiz': 'Kuis',
      'midterm': 'UTS',
      'final': 'UAS'
    };
    return labels[type] || type;
  };

  const handleCancel = () => {
    setShowForm(false);
    setEditingId(null);
    setFormData({ studentId: '', subject: '', gradeType: 'daily', score: '', notes: '' });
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
                <FiBarChart2 style={{ marginRight: '0.5rem', display: 'inline' }} />
                Tabel Nilai
              </div>
              {user?.role === 'guru' && (
                <button
                  onClick={() => setShowForm(true)}
                  className="btn btn-primary"
                  disabled={showForm}
                >
                  <FiPlus /> Tambah Nilai
                </button>
              )}
            </div>

            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            {user?.role === 'guru' && showForm && (
              <div style={styles.formContainer}>
                <h3>{editingId ? 'Edit Nilai' : 'Tambah Nilai Baru'}</h3>
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label>Nama Siswa</label>
                    <input
                      type="text"
                      name="studentId"
                      value={formData.studentId}
                      onChange={handleChange}
                      placeholder="ID atau nama siswa"
                      required
                    />
                  </div>

                  <div style={styles.twoColumn}>
                    <div className="form-group">
                      <label>Mata Pelajaran</label>
                      <input
                        type="text"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="Contoh: Matematika"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Tipe Penilaian</label>
                      <select
                        name="gradeType"
                        value={formData.gradeType}
                        onChange={handleChange}
                      >
                        <option value="daily">Harian</option>
                        <option value="quiz">Kuis</option>
                        <option value="midterm">UTS</option>
                        <option value="final">UAS</option>
                      </select>
                    </div>
                  </div>

                  <div style={styles.twoColumn}>
                    <div className="form-group">
                      <label>Nilai (0-100)</label>
                      <input
                        type="number"
                        name="score"
                        value={formData.score}
                        onChange={handleChange}
                        min="0"
                        max="100"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Catatan</label>
                    <textarea
                      name="notes"
                      value={formData.notes}
                      onChange={handleChange}
                      placeholder="Catatan atau keterangan (opsional)"
                    />
                  </div>

                  <div style={styles.buttonGroup}>
                    <button type="submit" className="btn btn-primary">
                      {editingId ? 'Update Nilai' : 'Simpan Nilai'}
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
              <div style={styles.loadingText}>Memuat nilai...</div>
            ) : grades.length === 0 ? (
              <div style={styles.emptyText}>Belum ada nilai yang tercatat</div>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>No</th>
                    {user?.role === 'guru' && <th>Nama Siswa</th>}
                    <th>Mata Pelajaran</th>
                    <th>Tipe Penilaian</th>
                    <th>Nilai</th>
                    <th>Tanggal</th>
                    <th>Catatan</th>
                    {user?.role === 'guru' && <th>Aksi</th>}
                  </tr>
                </thead>
                <tbody>
                  {grades.map((grade, index) => (
                    <tr key={grade._id}>
                      <td>{index + 1}</td>
                      {user?.role === 'guru' && (
                        <td>{grade.studentId?.firstName} {grade.studentId?.lastName}</td>
                      )}
                      <td>{grade.subject}</td>
                      <td>{getGradeTypeLabel(grade.gradeType)}</td>
                      <td>
                        <span style={{
                          fontWeight: 'bold',
                          color: grade.score >= 75 ? '#10b981' : '#ef4444'
                        }}>
                          {grade.score}
                        </span>
                      </td>
                      <td>{new Date(grade.date).toLocaleDateString('id-ID')}</td>
                      <td>{grade.notes || '-'}</td>
                      {user?.role === 'guru' && (
                        <td>
                          <button
                            onClick={() => handleEdit(grade)}
                            className="btn btn-primary"
                            style={styles.smallBtn}
                          >
                            <FiEdit />
                          </button>
                          <button
                            onClick={() => handleDelete(grade._id)}
                            className="btn btn-danger"
                            style={styles.smallBtn}
                          >
                            <FiTrash2 />
                          </button>
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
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
  smallBtn: {
    fontSize: '0.85rem',
    padding: '0.4rem 0.8rem',
    marginRight: '0.25rem'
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

export default Grades;
