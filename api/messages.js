import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();

  // POST — simpan pesan dari Reni
  if (req.method === 'POST') {
    const { name, message } = req.body;
    if (!name || !message) return res.status(400).json({ error: 'name dan message wajib' });
    if (message.length > 1000) return res.status(400).json({ error: 'Pesan terlalu panjang' });

    const { error } = await supabase
      .from('messages')
      .insert([{ name: name.trim(), message: message.trim() }]);

    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json({ ok: true });
  }

  // GET — baca pesan (admin only)
  if (req.method === 'GET') {
    const { pass } = req.query;
    if (pass !== process.env.ADMIN_PASS) return res.status(401).json({ error: 'Unauthorized' });

    const { data, error } = await supabase
      .from('messages')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) return res.status(500).json({ error: error.message });
    return res.status(200).json(data);
  }

  res.status(405).json({ error: 'Method not allowed' });
}
