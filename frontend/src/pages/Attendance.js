import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { attendanceAPI } from '../services';
import { FiCheckCircle, FiFileText, FiAlertCircle } from 'react-icons/fi';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

const Attendance = () => {
  const { user } = useAuth();
  const [status, setStatus] = useState('hadir');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (date) => {
    return date.toLocaleTimeString('id-ID');
  };

  const isWithinTimeWindow = () => {
    const hours = currentTime.getHours();
    const minutes = currentTime.getMinutes();
    const currentMinutes = hours * 60 + minutes;

    if (user?.role === 'guru') {
      const start = 6 * 60 + 50; // 06:50
      const end = 7 * 60 + 30; // 07:30
      return currentMinutes >= start && currentMinutes <= end;
    } else {
      const start = 7 * 60; // 07:00
      const end = 8 * 60; // 08:00
      return currentMinutes >= start && currentMinutes <= end;
    }
  };

  const getTimeWindowMessage = () => {
    if (user?.role === 'guru') {
      return 'Absensi Guru: 06:50 - 07:30';
    } else {
      return 'Absensi Siswa: 07:00 - 08:00';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!isWithinTimeWindow()) {
      setError(`Waktu absensi telah berakhir. ${getTimeWindowMessage()}`);
      return;
    }

    if (status === 'hadir') {
      setError('Fitur pemindaian wajah sedang dalam pengembangan. Silakan gunakan izin atau sakit untuk sekarang.');
      return;
    }

    if (!description && (status === 'izin' || status === 'sakit')) {
      setError('Keterangan diperlukan untuk status izin atau sakit');
      return;
    }

    setLoading(true);

    try {
      await attendanceAPI.markAttendance({
        status,
        faceVerified: false,
        description: description || null,
        permissionLetter: null
      });
      setSuccess('Absensi berhasil dicatat!');
      setStatus('hadir');
      setDescription('');
    } catch (err) {
      setError(err.response?.data?.message || 'Gagal mencatat absensi');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <Navbar />
      <div className="main-container">
        <Sidebar />
        <div className="content">
          <div className="card">
            <div className="card-header">
              <FiCheckCircle style={{ marginRight: '0.5rem', display: 'inline' }} />
              Absensi
            </div>

            <div style={styles.timeDisplay}>
              <h2 style={styles.timeText}>{formatTime(currentTime)}</h2>
              <p style={styles.timeWindowText}>{getTimeWindowMessage()}</p>
              <div style={{
                ...styles.timeStatus,
                background: isWithinTimeWindow() ? '#d1fae5' : '#fee2e2',
                color: isWithinTimeWindow() ? '#065f46' : '#991b1b'
              }}>
                {isWithinTimeWindow() ? '✓ Waktu absensi aktif' : '✗ Waktu absensi telah berakhir'}
              </div>
            </div>

            {error && <div className="alert alert-danger">{error}</div>}
            {success && <div className="alert alert-success">{success}</div>}

            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Status Kehadiran</label>
                <select
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                  disabled={!isWithinTimeWindow()}
                >
                  <option value="hadir">Hadir (Wajah Scan)</option>
                  <option value="izin">Izin</option>
                  <option value="sakit">Sakit</option>
                </select>
              </div>

              {(status === 'izin' || status === 'sakit') && (
                <div className="form-group">
                  <label>
                    {status === 'izin' ? 'Alasan Izin' : 'Keterangan Sakit'}
                  </label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder={status === 'izin' ? 'Jelaskan alasan izin Anda...' : 'Jelaskan gejala atau keterangan sakit Anda...'}
                  />
                </div>
              )}

              <button
                type="submit"
                className="btn btn-primary"
                disabled={!isWithinTimeWindow() || loading}
              >
                {loading ? 'Memproses...' : 'Absen Sekarang'}
              </button>
            </form>

            <div style={styles.infoBox}>
              <FiAlertCircle style={{ marginRight: '0.5rem', display: 'inline' }} />
              <strong>Catatan:</strong>
              <ul style={styles.infoList}>
                <li>Pastikan Anda berada di lokasi sekolah untuk absensi "Hadir"</li>
                <li>Fitur pemindaian wajah memerlukan kamera dan izin akses</li>
                <li>Absensi hanya dapat dilakukan dalam jam yang ditentukan</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const styles = {
  timeDisplay: {
    background: '#f0f9ff',
    border: '2px solid #2563eb',
    borderRadius: '0.5rem',
    padding: '2rem',
    marginBottom: '2rem',
    textAlign: 'center'
  },
  timeText: {
    fontSize: '2.5rem',
    color: '#2563eb',
    margin: '0 0 0.5rem 0'
  },
  timeWindowText: {
    fontSize: '1rem',
    color: '#6b7280',
    margin: '0.5rem 0'
  },
  timeStatus: {
    padding: '0.75rem',
    borderRadius: '0.25rem',
    marginTop: '1rem',
    fontWeight: '500'
  },
  infoBox: {
    background: '#fef3c7',
    border: '1px solid #fcd34d',
    borderRadius: '0.25rem',
    padding: '1rem',
    marginTop: '2rem',
    color: '#92400e'
  },
  infoList: {
    marginLeft: '1.5rem',
    marginTop: '0.5rem'
  }
};

export default Attendance;
