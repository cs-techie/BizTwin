import {
  mockChatResponse,
  mockInsightsResponse,
  mockPredictionsResponse,
  mockSimulationResponse,
} from '../mocks/responses';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';
const N8N_WEBHOOK_URL = import.meta.env.VITE_N8N_WEBHOOK_URL || '';
const USE_MOCK = (import.meta.env.VITE_USE_MOCK || 'false').toLowerCase() === 'true';
const API_KEY = import.meta.env.VITE_API_KEY || '';

const wait = (ms = 450) => new Promise((resolve) => setTimeout(resolve, ms));

const request = async (path, options = {}) => {
  const url = `${API_BASE_URL}${path}`;
  const headers = {
    'Content-Type': 'application/json',
    ...(API_KEY && { 'Authorization': `Bearer ${API_KEY}` }),
    ...options.headers,
  };

  const response = await fetch(url, {
    headers,
    ...options,
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `API request failed: ${response.status}`);
  }

  return response.json();
};

// N8N Webhook request
const webhookRequest = async (workflowName, data) => {
  if (!N8N_WEBHOOK_URL) {
    throw new Error('N8N Webhook URL not configured');
  }

  const url = `${N8N_WEBHOOK_URL}/${workflowName}`;
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...(API_KEY && { 'Authorization': `Bearer ${API_KEY}` }),
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error(text || `Webhook request failed: ${response.status}`);
  }

  return response.json();
};

export const getInsights = async () => {
  if (USE_MOCK) {
    await wait();
    return mockInsightsResponse;
  }
  
  try {
    return await webhookRequest('insights', {});
  } catch (error) {
    console.error('Webhook failed, trying REST API:', error);
    return request('/api/insights');
  }
};

export const getPredictions = async () => {
  if (USE_MOCK) {
    await wait();
    return mockPredictionsResponse;
  }
  
  try {
    return await webhookRequest('predictions', {});
  } catch (error) {
    console.error('Webhook failed, trying REST API:', error);
    return request('/api/predictions');
  }
};

export const runSimulation = async (payload) => {
  if (USE_MOCK) {
    await wait();
    return {
      ...mockSimulationResponse,
      priceChange: payload.priceChange,
    };
  }

  try {
    return await webhookRequest('simulation', payload);
  } catch (error) {
    console.error('Webhook failed, trying REST API:', error);
    return request('/api/simulate', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }
};

export const sendChatMessage = async (payload) => {
  if (USE_MOCK) {
    await wait();
    return {
      answer: `${mockChatResponse.answer}\n\nContext: Based on message "${payload.message}"`,
    };
  }

  try {
    return await webhookRequest('chat', payload);
  } catch (error) {
    console.error('Webhook failed, trying REST API:', error);
    return request('/api/chat', {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  }
};
