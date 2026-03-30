const API_URL = 'http://localhost:8000/api';

export const api = {
    async get(endpoint) {
        const response = await fetch(`${API_URL}${endpoint}`, {
            headers: {
                'Accept': 'application/json'
            }
        });
        return response.json();
    },
    
    async post(endpoint, data) {
        const response = await fetch(`${API_URL}${endpoint}`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(data)
        });
        return response.json();
    }
};

// Test connection
export const testConnection = async () => {
    try {
        const data = await api.get('/test');
        console.log('✅ Backend connected:', data);
        return data;
    } catch (error) {
        console.error('❌ Cannot connect to backend:', error);
        return null;
    }
};

// Get skills from backend
export const getSkills = async () => {
    try {
        const data = await api.get('/skills');
        return data.data || [];
    } catch (error) {
        console.log('Using fallback skills');
        return getFallbackSkills();
    }
};

// Submit contact form
export const submitContact = async (contactData) => {
    try {
        const result = await api.post('/contact', contactData);
        return result;
    } catch (error) {
        console.error('Error submitting contact:', error);
        throw error;
    }
};

// Fallback skills if backend fails
const getFallbackSkills = () => [
    { name: 'React', level: 95, category: 'Frontend Development', color: '#61DAFB' },
    { name: 'JavaScript', level: 90, category: 'Frontend Development', color: '#F7DF1E' },
    { name: 'Node.js', level: 85, category: 'Backend Development', color: '#339933' }
];