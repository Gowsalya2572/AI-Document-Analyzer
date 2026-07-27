import { api } from './api';

export const uploadDocument = async (file) => {
    const formData = new FormData();
    formData.append('file', file);
    const response = await api.post('/document/upload', formData, {
        headers: {
            'Content-Type': 'multipart/form-data'
        }
    });
    return response.data.data.document;
};

export const getDocuments = async () => {
    const response = await api.get('/document');
    return response.data.data.documents;
};

export const getDocument = async (id) => {
    const response = await api.get(`/document/${id}`);
    return response.data.data.document;
};

export const deleteDocument = async (id) => {
    const response = await api.delete(`/document/${id}`);
    return response.data;
};
