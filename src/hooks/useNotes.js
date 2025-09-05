import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from '../contexts/AuthContext';

export function useNotes() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchNotes();
    } else {
      setNotes([]);
      setLoading(false);
    }
  }, [user]);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .order('updated_at', { ascending: false });

      if (error) throw error;
      setNotes(data || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const createNote = async (title, content) => {
    try {
      const { data, error } = await supabase
        .from('notes')
        .insert([{ title, content }])
        .select()
        .single();

      if (error) throw error;
      setNotes(prev => [data, ...prev]);
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  };

  const updateNote = async (id, title, content) => {
    try {
      const { data, error } = await supabase
        .from('notes')
        .update({ title, content })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      setNotes(prev => prev.map(note => note.id === id ? data : note));
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  };

  const deleteNote = async (id) => {
    try {
      const { error } = await supabase
        .from('notes')
        .delete()
        .eq('id', id);

      if (error) throw error;
      setNotes(prev => prev.filter(note => note.id !== id));
      return { error: null };
    } catch (error) {
      return { error };
    }
  };

  const togglePublic = async (id, isPublic) => {
    try {
      const { data, error } = await supabase
        .from('notes')
        .update({ is_public: isPublic })
        .eq('id', id)
        .select()
        .single();

      if (error) throw error;
      setNotes(prev => prev.map(note => note.id === id ? data : note));
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  };

  const getPublicNote = async (publicId) => {
    try {
      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .eq('public_id', publicId)
        .eq('is_public', true)
        .single();

      if (error) throw error;
      return { data, error: null };
    } catch (error) {
      return { data: null, error };
    }
  };

  return {
    notes,
    loading,
    error,
    createNote,
    updateNote,
    deleteNote,
    togglePublic,
    getPublicNote,
    refetch: fetchNotes,
  };
}