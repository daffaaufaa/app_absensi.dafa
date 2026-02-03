import api from './api';

const authAPI = {
  login: (username, password) => 
    api.post('/auth/login', { username, password }),
  
  register: (userData) => 
    api.post('/auth/register', userData),
  
  getProfile: () => 
    api.get('/auth/profile'),
  
  updateProfile: (data) => 
    api.put('/auth/profile', data),
  
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  }
};

const attendanceAPI = {
  markAttendance: (data) => 
    api.post('/attendance/mark', data),
  
  getMyAttendance: (params) => 
    api.get('/attendance/my', { params }),
  
  getClassAttendance: (params) => 
    api.get('/attendance/class', { params }),
  
  updateAttendanceStatus: (attendanceId, data) => 
    api.put(`/attendance/${attendanceId}`, data)
};

const journalAPI = {
  createJournal: (data) => 
    api.post('/journal', data),
  
  getMyJournals: (params) => 
    api.get('/journal', { params }),
  
  updateJournal: (journalId, data) => 
    api.put(`/journal/${journalId}`, data),
  
  deleteJournal: (journalId) => 
    api.delete(`/journal/${journalId}`)
};

const gradeAPI = {
  createGrade: (data) => 
    api.post('/grade', data),
  
  getStudentGrades: (studentId) => 
    api.get(`/grade/student/${studentId}`),
  
  getClassGrades: (params) => 
    api.get('/grade/class', { params }),
  
  getMyGrades: () => 
    api.get('/grade/my'),
  
  updateGrade: (gradeId, data) => 
    api.put(`/grade/${gradeId}`, data),
  
  deleteGrade: (gradeId) => 
    api.delete(`/grade/${gradeId}`)
};

export { authAPI, attendanceAPI, journalAPI, gradeAPI };
