import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
    'https://agjrldjwltpnqeixsgcx.supabase.co',
    'sb_publishable_G_xEfZNnQRbtee0duMwOKw_eYI5OhAP'
);

export default async function handler(req, res) {
    if (req.method === 'GET') {
        const { data, error } = await supabase.from('bookmarks').select('*').order('created_at', { ascending: false });
        if (error) return res.status(500).json(error);
        return res.status(200).json(data);
    }

    if (req.method === 'POST') {
        const { name } = req.body;
        const { data, error } = await supabase.from('bookmarks').insert([{ name }]);
        if (error) return res.status(500).json(error);
        return res.status(200).json(data);
    }

    if (req.method === 'DELETE') {
        const { error } = await supabase.from('bookmarks').delete().neq('id', 0);
        if (error) return res.status(500).json(error);
        return res.status(200).json({ message: 'Database cleared' });
    }
}