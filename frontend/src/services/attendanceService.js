import api from './api'

export const attendanceService = {
  // Mark attendance (Admin)
  async markAttendance(attendanceData) {
    console.log('📤 Sending attendance data:', attendanceData);
    
    try {
      const response = await api.post('/auth/attendance', attendanceData);
      console.log('✅ Attendance marked successfully:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Attendance marking failed:', error);
      if (error.response) {
        console.error('📡 Response error:', error.response.data);
        console.error('📡 Response status:', error.response.status);
      } else if (error.request) {
        console.error('📡 No response received:', error.request);
      } else {
        console.error('📡 Request setup error:', error.message);
      }
      throw error;
    }
  },

  // Get all attendance records (Admin)
  async getAllAttendance() {
    console.log('📥 Fetching all attendance records');
    
    try {
      const response = await api.get('/auth/allattendance');
      console.log('✅ All attendance fetch successful:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ All attendance fetch failed:');
      if (error.response) {
        console.error('📡 Response error:', error.response.data);
        console.error('📡 Response status:', error.response.status);
      } else if (error.request) {
        console.error('📡 No response received - Network error');
        console.error('📡 Request details:', error.request);
      } else {
        console.error('📡 Request setup error:', error.message);
      }
      throw error;
    }
  },

  // Get attendance by employee ID
  async getAttendanceByEmployeeId(employeeId) {
    console.log('📥 Fetching attendance for employee:', employeeId);
    
    try {
      const response = await api.get(`/auth/attendance/${employeeId}`);
      console.log('✅ Employee attendance fetch successful:', response.data);
      return response.data;
    } catch (error) {
      console.error('❌ Employee attendance fetch failed:');
      if (error.response) {
        console.error('📡 Response error:', error.response.data);
        console.error('📡 Response status:', error.response.status);
        console.error('📡 Response headers:', error.response.headers);
      } else if (error.request) {
        console.error('📡 No response received - Check if backend is running');
        console.error('📡 Request was made but no response');
      } else {
        console.error('📡 Request setup error:', error.message);
      }
      throw error;
    }
  }
}