import axios from 'axios';

const AxiosMixin = {
  created() {
    this.axios = axios.create({
      baseURL: process.env.VUE_APP_API_BASE_URL || 'http://localhost:3000',
      timeout: 30000,
      headers: { 'Content-Type': 'application/json' },
    });
  },
};

export default AxiosMixin;
