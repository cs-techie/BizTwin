import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import OpenAI from 'openai';
import { createClient } from '@supabase/supabase-js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
dotenv.config({ path: path.resolve(__dirname, '../.env') });

const app = express();
const PORT = Number(process.env.PORT || 8080);

app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Return a clean 400 for invalid JSON payloads instead of raw parser stack traces.
app.use((error, _req, res, next) => {
  if (error && error.type === 'entity.parse.failed') {
    return res.status(400).json({
      status: 'failed',
      message: 'Invalid JSON body. Please send a valid JSON payload.',
    });
  }

  return next(error);
});

const openai = process.env.OPENAI_API_KEY ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY }) : null;
const supabase = process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
  ? createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY)
  : null;

const validatePayload = (payload) => {
  const action = String(payload?.action || '').trim();
  const impact = String(payload?.expectedImpact || payload?.impact || '').trim();
  const target = Array.isArray(payload?.target)
    ? payload.target.map((value) => String(value || '').trim()).filter(Boolean)
    : [];

  if (!action) {
    throw new Error('Missing required field: action');
  }

  return { action, impact, target };
};

const buildPrompt = ({ action, target, impact }) => {
  const targetList = target.length ? target.join(', ') : 'General customer segment';

  return [
    'Create a marketing campaign for the following:',
    `Action: ${action}`,
    `Target: ${targetList}`,
    `Expected Impact: ${impact || 'Not specified'}`,
    'Return valid JSON with keys:',
    '{',
    '  "whatsapp": "...",',
    '  "email": "...",',
    '  "promo": "..."',
    '}',
    'Rules: concise, practical, suitable for SMB campaigns.',
  ].join('\n');
};

const generateCampaignContent = async (payload) => {
  if (!openai) {
    throw new Error('OPENAI_API_KEY is not configured on the backend.');
  }

  const completion = await openai.chat.completions.create({
    model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
    messages: [
      {
        role: 'system',
        content: 'You are a marketing assistant. Output only strict JSON.',
      },
      {
        role: 'user',
        content: buildPrompt(payload),
      },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.5,
  });

  const raw = completion.choices?.[0]?.message?.content || '{}';
  const parsed = JSON.parse(raw);

  return {
    whatsapp: String(parsed.whatsapp || 'Special offer for selected customers. Contact us for details.').trim(),
    email: String(parsed.email || 'Campaign update for your customers.').trim(),
    promo: String(parsed.promo || 'Limited-time promo available now.').trim(),
  };
};

const storeCampaign = async ({ action }) => {
  if (!supabase) {
    return { skipped: true, reason: 'Supabase not configured' };
  }

  const payload = {
    action,
    status: 'launched',
    channels: ['whatsapp', 'email'],
    created_at: new Date().toISOString(),
  };

  const { error } = await supabase.from('campaigns').insert(payload);
  if (error) {
    throw new Error(`Supabase insert failed: ${error.message}`);
  }

  return { skipped: false };
};

app.post('/api/execute-action', async (req, res) => {
  try {
    const { action, impact, target } = validatePayload(req.body || {});

    const content = await generateCampaignContent({ action, impact, target });
    const dbResult = await storeCampaign({ action });

    res.status(200).json({
      status: 'launched',
      message: dbResult?.skipped
        ? 'Campaign executed successfully (database logging skipped: Supabase not configured).'
        : 'Campaign executed successfully',
      content,
    });
  } catch (error) {
    res.status(500).json({
      status: 'failed',
      message: error.message || 'Failed to execute campaign action',
    });
  }
});

app.get('/health', (_, res) => {
  res.status(200).json({ status: 'ok' });
});

app.listen(PORT, () => {
  console.log(`BizTwin API listening on http://localhost:${PORT}`);
});
