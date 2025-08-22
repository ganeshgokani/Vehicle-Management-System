import axios from 'axios';

const url = 'http://localhost:8080/api/customers';
export const records = () => axios.get(url);