import React, { useState } from 'react';
import { useNotes } from '../hooks/useNotes';
import { Plus, Search, Edit, Trash2, Share2, Lock, Unlock, ExternalLink } from 'lucide-react';
import NoteEditor from './NoteEditor';

export default function Dashboard() {
  const { notes, loading, createNote, updateNote, deleteNote, togglePublic } = useNotes();
  const [searchTerm, setSearchTerm] = useState('');
  const [showEditor, setShowEditor] = useState(false);
  const [editingNote, setEditingNote] = useState(null);

  const filteredNotes = notes.filter(note =>
    note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    note.content.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateNote = () => {
    setEditingNote(null);
    setShowEditor(true);
  };

  const handleEditNote = (note) => {
    setEditingNote(note);
    setShowEditor(true);
  };

  const handleSaveNote = async (title, content) => {
    if (editingNote) {
      await updateNote(editingNote.id, title, content);
    } else {
      await createNote(title, content);
    }
    setShowEditor(false);
    setEditingNote(null);
  };

  const handleDeleteNote = async (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      await deleteNote(id);
    }
  };

  const handleTogglePublic = async (note) => {
    await togglePublic(note.id, !note.is_public);
  };

  const copyShareLink = (publicId) => {
    const shareUrl = `${window.location.origin}/share/${publicId}`;
    navigator.clipboard.writeText(shareUrl);
    alert('Share link copied to clipboard!');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h2 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
            My Notes
          </h2>
          <p className="text-lg text-gray-600 mt-1">
            <span className="font-semibold text-purple-600">{notes.length}</span> note{notes.length !== 1 ? 's' : ''}
          </p>
        </div>
        
        <button
          onClick={handleCreateNote}
          className="inline-flex items-center px-6 py-3 border border-transparent shadow-xl text-base font-semibold rounded-xl text-white bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 focus:outline-none focus:ring-4 focus:ring-purple-300 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
        >
          <Plus className="h-5 w-5 mr-2" />
          New Note
        </button>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-purple-400" />
        <input
          type="text"
          placeholder="Search notes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-12 pr-6 py-4 border-2 border-gray-200 rounded-xl focus:ring-4 focus:ring-purple-200 focus:border-purple-400 transition-all duration-300 text-lg bg-white/80 backdrop-blur-sm shadow-lg hover:shadow-xl"
        />
      </div>

      {/* Notes Grid */}
      {filteredNotes.length === 0 ? (
        <div className="text-center py-16 bg-white/60 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20">
          <div className="text-purple-300 mb-6">
            <div className="relative inline-block">
              <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full blur-lg opacity-30 animate-pulse"></div>
              <Plus className="h-16 w-16 mx-auto relative z-10" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-3">
            {searchTerm ? 'No notes found' : 'No notes yet'}
          </h3>
          <p className="text-lg text-gray-600 mb-6">
            {searchTerm ? 'Try adjusting your search terms' : 'Get started by creating your first note'}
          </p>
          {!searchTerm && (
            <button
              onClick={handleCreateNote}
              className="inline-flex items-center px-6 py-3 border border-transparent shadow-xl text-base font-semibold rounded-xl text-white bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105"
            >
              <Plus className="h-5 w-5 mr-2" />
              Create Note
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredNotes.map((note) => (
            <div
              key={note.id}
              className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-xl border border-white/20 hover:shadow-2xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2 group"
            >
              <div className="p-8">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-xl font-bold text-gray-900 line-clamp-2 group-hover:text-purple-900 transition-colors">
                    {note.title}
                  </h3>
                  <div className="flex items-center space-x-1 ml-2">
                    {note.is_public ? (
                      <div className="relative">
                        <div className="absolute inset-0 bg-emerald-400 rounded-full blur opacity-50 animate-pulse"></div>
                        <Unlock className="h-5 w-5 text-emerald-500 relative z-10" />
                      </div>
                    ) : (
                      <Lock className="h-5 w-5 text-gray-400" />
                    )}
                  </div>
                </div>
                
                <p className="text-gray-600 text-base line-clamp-3 mb-6 leading-relaxed">
                  {note.content || 'No content'}
                </p>
                
                <div className="flex items-center justify-between text-sm text-gray-500 mb-6">
                  <span className="font-medium">
                    {new Date(note.updated_at).toLocaleDateString()}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    note.is_public 
                      ? 'bg-emerald-100 text-emerald-700' 
                      : 'bg-gray-100 text-gray-600'
                  }`}>
                    {note.is_public ? 'Public' : 'Private'}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleEditNote(note)}
                      className="p-3 text-gray-400 hover:text-blue-600 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 rounded-xl transition-all duration-300 transform hover:scale-110"
                      title="Edit note"
                    >
                      <Edit className="h-5 w-5" />
                    </button>
                    
                    <button
                      onClick={() => handleDeleteNote(note.id)}
                      className="p-3 text-gray-400 hover:text-red-600 hover:bg-gradient-to-r hover:from-red-50 hover:to-pink-50 rounded-xl transition-all duration-300 transform hover:scale-110"
                      title="Delete note"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => handleTogglePublic(note)}
                      className={`p-3 rounded-xl transition-all duration-300 transform hover:scale-110 ${
                        note.is_public
                          ? 'text-emerald-600 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-green-50'
                          : 'text-gray-400 hover:text-emerald-600 hover:bg-gradient-to-r hover:from-emerald-50 hover:to-green-50'
                      }`}
                      title={note.is_public ? 'Make private' : 'Make public'}
                    >
                      <Share2 className="h-5 w-5" />
                    </button>
                    
                    {note.is_public && (
                      <button
                        onClick={() => copyShareLink(note.public_id)}
                        className="p-3 text-gray-400 hover:text-purple-600 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 rounded-xl transition-all duration-300 transform hover:scale-110"
                        title="Copy share link"
                      >
                        <ExternalLink className="h-5 w-5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Note Editor Modal */}
      {showEditor && (
        <NoteEditor
          note={editingNote}
          onSave={handleSaveNote}
          onCancel={() => {
            setShowEditor(false);
            setEditingNote(null);
          }}
        />
      )}
    </div>
  );
}