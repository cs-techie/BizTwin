export const N8N_CONFIG = {
  webhooks: {
    insights: 'insights',
    predictions: 'predictions',
    simulation: 'simulation',
    chat: 'chat',
  },
  
  // Expected data structures for n8n workflows
  schemas: {
    insights: {
      salesToday: 'string',
      topProduct: 'string',
      worstProduct: 'string',
      alerts: 'number',
      peakHours: 'string',
      aiInsights: 'string',
      trendData: 'array',
    },
    
    predictions: {
      predictions: 'array',
    },
    
    simulation: {
      salesImpact: 'string',
      profitImpact: 'string',
      affectedProducts: 'string',
      recommendation: 'string',
    },
    
    chat: {
      answer: 'string',
    },
  },
};

export default N8N_CONFIG;
