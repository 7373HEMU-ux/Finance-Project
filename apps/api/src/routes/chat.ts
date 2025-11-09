import { Router } from 'express';

const router = Router();

router.post('/', async (req, res) => {
  const { query } = req.body;
  console.log('Received chat query:', query);

  if (!query || typeof query !== 'string') {
    return res.status(400).json({ error: 'Query is required' });
  }

  const vannaApiUrl = process.env.VANNA_API_BASE_URL || 'http://localhost:8000';

  try {
    const response = await fetch(`${vannaApiUrl}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ query }),
    });

    if (!response.ok) {
      let errorData: any = {};
      try {
        const text = await response.text();
        if (text) {
          errorData = JSON.parse(text);
        } else {
          errorData = { detail: `HTTP ${response.status}: ${response.statusText}` };
        }
      } catch (parseError) {
        errorData = { detail: `HTTP ${response.status}: ${response.statusText}` };
      }
      
      const errorMessage = errorData.detail || errorData.message || errorData.error || `Vanna API error: ${response.statusText}`;
      const error = new Error(errorMessage);
      (error as any).status = response.status;
      (error as any).errorData = errorData;
      throw error;
    }

    const data = await response.json();
    res.json(data);
  } catch (error: any) {
    console.error('Error calling Vanna AI:', error);
    
    // Check if it's a connection error
    if (error.message?.includes('ECONNREFUSED') || error.message?.includes('fetch failed') || error.code === 'ECONNREFUSED') {
      return res.status(503).json({
        error: 'Chat service unavailable',
        message: 'The Vanna AI service is not running. Please start it on port 8000.',
        details: 'To start the service, run: cd services/vanna && python app.py',
      });
    }
    
    // Pass through the error status and message from Vanna service
    const status = (error as any).status || 500;
    const errorData = (error as any).errorData || {};
    
    res.status(status).json({
      error: errorData.detail || 'Failed to process query',
      message: errorData.detail || error.message || 'Unknown error occurred',
      status: status,
    });
  }
});

export { router as chatRouter };

