import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { attendanceAPI } from '../services';
import { FiEdit, FiTrash2, FiRefreshCw } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const AttendanceTable = () => {
  const { user } = useAuth();
  const [attendance, setAttendance] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [className, setClassName] = useState('');

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    setLoading(true);
    setError('');

    try {
      let data;
      if (user?.role === 'guru' && className) {
        const response = await attendanceAPI.getClassAttendance({ class: className });
        data = response.data;
      } else {
        const response = await attendanceAPI.getMyAttendance();
        data = response.data;
      }
      setAttendance(data);
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal memuat data kehadiran');
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadgeColor = (status) => {
    switch(status) {
      case 'hadir': return 'badge-success';
      case 'izin': return 'badge-warning';
      case 'sakit': return 'badge-info';
      case 'alpa': return 'badge-danger';
      default: return '';
    }
  };

  const getStatusText = (status) => {
    const statusMap = {
      'hadir': 'Hadir',
      'izin': 'Izin',
      'sakit': 'Sakit',
      'alpa': 'Alpa'
    };
    return statusMap[status] || status;
  };

  return (
    <div>
      <Navbar />
      <div className="main-container">
        <Sidebar />
        <div className="content">
          <div className="card">
            <div className="card-header">
              Tabel Kehadiran
            </div>

            {error && <div className="alert alert-danger">{error}</div>}

            {user?.role === 'guru' && (
              <div style={styles.filterSection}>
                <input
                  type="text"
                  placeholder="Masukkan nama kelas (contoh: 10A)"
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  style={styles.input}
                />
                <button onClick={fetchAttendance} className="btn btn-primary">
                  <FiRefreshCw /> Muat Data
                </button>
              </div>
            )}

            {loading ? (
              <div style={styles.loadingText}>Memuat data...</div>
            ) : attendance.length === 0 ? (
              <div style={styles.emptyText}>Tidak ada data kehadiran</div>
            ) : (
              <table className="table">
                <thead>
                  <tr>
                    <th>No</th>
                    {user?.role === 'guru' && <th>Nama Siswa</th>}
                    {user?.role === 'guru' && <th>NISN</th>}
                    <th>Tanggal</th>
                    <th>Waktu</th>
                    <th>Status</th>
                    <th>Keterangan</th>
                  </tr>
                </thead>
                <tbody>
                  {attendance.map((item, index) => (
                    <tr key={item._id}>
                      <td>{index + 1}</td>
                      {user?.role === 'guru' && (
                        <td>{item.userId?.firstName} {item.userId?.lastName}</td>
                      )}
                      {user?.role === 'guru' && <td>{item.userId?.nisn || '-'}</td>}
                      <td>{new Date(item.date).toLocaleDateString('id-ID')}</td>
                      <td>{item.time}</td>
                      <td>
                        <span className={`badge ${getStatusBadgeColor(item.status)}`}>
                          {getStatusText(item.status)}
                        </span>
                      </td>
                      <td>{item.description || '-'}</td>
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
  filterSection: {
    display: 'flex',
    gap: '1rem',
    marginBottom: '2rem'
  },
  input: {
    flex: 1,
    padding: '0.5rem',
    border: '1px solid #e5e7eb',
    borderRadius: '0.25rem',
    fontSize: '0.95rem'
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

export default AttendanceTable;
