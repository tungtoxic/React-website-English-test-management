  import axios from 'axios';

  const API_URL = 'http://localhost:3001';

  // Exams API
  export const examAPI = {
    getAllExams: async () => {
      try {
        const response = await axios.get(`${API_URL}/exams`);
        return response.data;
      } catch (error) {
        console.error('Error fetching exams:', error);
        throw new Error('Không thể tải danh sách đề thi');
      }
    },
    
    getExamById: async (id) => {
      try {
        const response = await axios.get(`${API_URL}/exams/${id}`);
        return response.data;
      } catch (error) {
        console.error('Error fetching exam:', error);
        throw new Error('Không thể tải thông tin đề thi');
      }
    },
    
    createExam: async (examData) => {
      try {
        const response = await axios.post(`${API_URL}/exams`, examData);
        return response.data;
      } catch (error) {
        console.error('Error creating exam:', error);
        throw new Error('Không thể tạo đề thi');
      }
    },
    
    updateExam: async (id, examData) => {
      try {
        const response = await axios.put(`${API_URL}/exams/${id}`, examData);
        return response.data;
      } catch (error) {
        console.error('Error updating exam:', error);
        throw new Error('Không thể cập nhật đề thi');
      }
    },
    
    deleteExam: async (id) => {
      try {
        await axios.delete(`${API_URL}/exams/${id}`);
      } catch (error) {
        console.error('Error deleting exam:', error);
        throw new Error('Không thể xóa đề thi');
      }
    }
  };

  // Questions API
  export const questionAPI = {
    getAllQuestions: async () => {
      try {
        const response = await axios.get(`${API_URL}/questions`);
        return response.data;
      } catch (error) {
        console.error('Error fetching questions:', error);
        throw new Error('Không thể tải danh sách câu hỏi');
      }
    },

    getQuestionById: async (id) => {
      try {
        const response = await axios.get(`${API_URL}/questions/${id}`);
        return response.data;
      } catch (error) {
        console.error('Error fetching question:', error);
        throw new Error('Không thể tải thông tin câu hỏi');
      }
    },

    createQuestion: async (questionData) => {
      try {
        const response = await axios.post(`${API_URL}/questions`, questionData);
        return response.data;
      } catch (error) {
        console.error('Error creating question:', error);
        throw new Error('Không thể tạo câu hỏi');
      }
    },

    updateQuestion: async (id, questionData) => {
      try {
        const response = await axios.put(`${API_URL}/questions/${id}`, questionData);
        return response.data;
      } catch (error) {
        console.error('Error updating question:', error);
        throw new Error('Không thể cập nhật câu hỏi');
      }
    },

    deleteQuestion: async (id) => {
      try {
        await axios.delete(`${API_URL}/questions/${id}`);
      } catch (error) {
        console.error('Error deleting question:', error);
        throw new Error('Không thể xóa câu hỏi');
      }
    }
  };

  // Results API
  export const resultAPI = {
    submitResult: async (resultData) => {
      try {
        const response = await axios.post(`${API_URL}/results`, resultData);
        return response.data;
      } catch (error) {
        console.error('Error submitting result:', error);
        throw new Error('Không thể nộp kết quả');
      }
    },
    
    getResultsByUser: async (userId) => {
      try {
        const response = await axios.get(`${API_URL}/results?userId=${userId}`);
        return response.data;
      } catch (error) {
        console.error('Error fetching user results:', error);
        throw new Error('Không thể tải kết quả thi');
      }
    },

    getResultById: async (id) => {
      try {
        const response = await axios.get(`${API_URL}/results/${id}`);
        return response.data;
      } catch (error) {
        console.error('Error fetching result:', error);
        throw new Error('Không thể tải thông tin kết quả');
      }
    },

    getResultsByExam: async (examId) => {
      try {
        const response = await axios.get(`${API_URL}/results?examId=${examId}`);
        return response.data;
      } catch (error) {
        console.error('Error fetching exam results:', error);
        throw new Error('Không thể tải kết quả đề thi');
      }
    }
  };

  // Users API
  export const userAPI = {
    getAllUsers: async () => {
      try {
        const response = await axios.get(`${API_URL}/users`);
        return response.data;
      } catch (error) {
        console.error('Error fetching users:', error);
        throw new Error('Không thể tải danh sách người dùng');
      }
    },

    getUserById: async (id) => {
      try {
        const response = await axios.get(`${API_URL}/users/${id}`);
        return response.data;
      } catch (error) {
        console.error('Error fetching user:', error);
        throw new Error('Không thể tải thông tin người dùng');
      }
    },

    createUser: async (userData) => {
      try {
        const response = await axios.post(`${API_URL}/users`, userData);
        return response.data;
      } catch (error) {
        console.error('Error creating user:', error);
        throw new Error('Không thể tạo người dùng');
      }
    },

    updateUser: async (id, userData) => {
      try {
        const response = await axios.put(`${API_URL}/users/${id}`, userData);
        return response.data;
      } catch (error) {
        console.error('Error updating user:', error);
        throw new Error('Không thể cập nhật người dùng');
      }
    },

    deleteUser: async (id) => {
      try {
        await axios.delete(`${API_URL}/users/${id}`);
      } catch (error) {
        console.error('Error deleting user:', error);
        throw new Error('Không thể xóa người dùng');
      }
    }
  };