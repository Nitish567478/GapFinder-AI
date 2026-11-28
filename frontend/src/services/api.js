import axios from 'axios';

const apiBaseURL = import.meta.env.VITE_API_BASE_URL || (
  import.meta.env.PROD
    ? 'https://gapfinder-ai-at0e.onrender.com/api'
    : '/api'
);

const api = axios.create({
  baseURL: apiBaseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

                                          
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('gapfinder_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

                                                    
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('gapfinder_token');
      localStorage.removeItem('gapfinder_user');
      if (window.location.pathname !== '/login') {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export const getErrorMessage = (err, fallback = "An unexpected error occurred") => {
  if (!err) return fallback;
  const detail = err.response?.data?.detail;
  if (typeof detail === 'string') return detail;
  if (Array.isArray(detail)) {
    return detail.map(d => {
      if (typeof d === 'string') return d;
      return d.msg || d.message || (d.loc ? `${d.loc.slice(-1)[0]}: ${d.type}` : JSON.stringify(d));
    }).join('; ');
  }
  if (typeof detail === 'object' && detail !== null) {
    return detail.msg || detail.message || JSON.stringify(detail);
  }
  return err.message || fallback;
};

export const authApi = {
  login: async (email, password) => {
    const { data } = await api.post('/auth/login', { email, username: email, password });
    return data;
  },
  register: async (name, email, password) => {
    const { data } = await api.post('/auth/register', { name, email, password });
    return data;
  },
  getMe: async () => {
    const { data } = await api.get('/auth/me');
    return data;
  },
  logout: async () => {
    try {
      await api.post('/auth/logout');
    } finally {
      localStorage.removeItem('gapfinder_token');
      localStorage.removeItem('gapfinder_user');
    }
  },
};

export const documentApi = {
  upload: async (file, docType) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('doc_type', docType);
    const { data } = await api.post('/documents/upload', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },
  list: async () => {
    const { data } = await api.get('/documents');
    return data;
  },
  get: async (id) => {
    const { data } = await api.get(`/documents/${id}`);
    return data;
  },
  delete: async (id) => {
    const { data } = await api.delete(`/documents/${id}`);
    return data;
  },
  reprocess: async (id) => {
    const { data } = await api.post(`/documents/${id}/process`);
    return data;
  },
};

export const topicApi = {
  generate: async () => {
    const { data } = await api.post('/topics/generate');
    return data;
  },
  list: async () => {
    const { data } = await api.get('/topics');
    return data;
  },
  update: async (id, payload) => {
    const { data } = await api.patch(`/topics/${id}`, payload);
    return data;
  },
  mapPastPapers: async (documentId = null) => {
    const { data } = await api.post('/past-papers/map', { document_id: documentId });
    return data;
  },
  getPastPaperQuestions: async (topicId = null) => {
    const params = topicId ? { topic_id: topicId } : {};
    const { data } = await api.get('/past-papers/questions', { params });
    return data;
  },
};

export const quizApi = {
  generate: async (topicIds = null, numQuestionsPerTopic = 2) => {
    const { data } = await api.post('/quizzes/generate', {
      topic_ids: topicIds,
      num_questions_per_topic: numQuestionsPerTopic,
    });
    return data;
  },
  get: async (id) => {
    const { data } = await api.get(`/quizzes/${id}`);
    return data;
  },
  submit: async (id, answers) => {
    const { data } = await api.post(`/quizzes/${id}/submit`, { answers });
    return data;
  },
  getAttempts: async () => {
    const { data } = await api.get('/attempts');
    return data;
  },
};

export const gapReportApi = {
  getLatest: async () => {
    const { data } = await api.get('/gap-reports/latest');
    return data;
  },
  getById: async (id) => {
    const { data } = await api.get(`/gap-reports/${id}`);
    return data;
  },
};

export const revisionPlanApi = {
  generate: async (daysRemaining, dailyAvailableHours) => {
    const { data } = await api.post('/revision-plans/generate', {
      days_remaining: daysRemaining,
      daily_available_hours: dailyAvailableHours,
    });
    return data;
  },
  getActive: async () => {
    const { data } = await api.get('/revision-plans/active');
    return data;
  },
  updateTaskStatus: async (taskId, status) => {
    const { data } = await api.patch(`/revision-tasks/${taskId}`, { status });
    return data;
  },
};

export const progressApi = {
  getOverview: async () => {
    const { data } = await api.get('/progress/overview');
    return data;
  },
  getTopicTrends: async () => {
    const { data } = await api.get('/progress/topics');
    return data;
  },
};

export const tutorApi = {
  ask: async (question, topicId = null) => {
    const { data } = await api.post('/tutor/ask', { question, topic_id: topicId });
    return data;
  },
};

export default api;
