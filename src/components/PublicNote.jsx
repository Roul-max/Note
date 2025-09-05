import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useNotes } from '../hooks/useNotes';
import { BookOpen, Clock, Share2 } from 'lucide-react';

export default function PublicNote() {
  const { publicId } = useParams();
  const { getPublicNote } = useNotes();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (publicId) {
      fetchPublicNote();
    }
  }, [publicId]);

  const fetchPublicNote = async () => {
    try {
      setLoading(true);
      setError(null);
      const { data, error } = await getPublicNote(publicId);
      
      if (error || !data) {
        setError('Note not found or is not public');
      } else {
        setNote(data);
      }
    } catch (err) {
      setError('Failed to load note');
    } finally {
      setLoading(false);
    }
  };

  const copyShareLink = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Share link copied to clipboard!');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading note...</p>
        </div>
      </div>
    );
  }

  if (error || !note) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="text-gray-400 mb-4">
            <BookOpen className="h-12 w-12 mx-auto" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Note Not Found</h1>
          <p className="text-gray-600 mb-6">
            This note doesn't exist or is no longer public. Please check the link and try again.
          </p>
          <a
            href="/"
            className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 transition-colors"
          >
            Go to Notes App
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md shadow-lg border-b border-white/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-18">
            <div className="flex items-center">
              <div className="relative mr-4">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg blur opacity-30 animate-pulse"></div>
                <BookOpen className="h-10 w-10 text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text relative z-10" />
              </div>
              <span className="text-2xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
                Shared Note
              </span>
            </div>
            
            <div className="flex items-center space-x-4">
              <button
                onClick={copyShareLink}
                className="inline-flex items-center px-4 py-2 border-2 border-gray-200 shadow-lg text-sm leading-4 font-semibold rounded-xl text-gray-700 bg-white/80 hover:bg-gradient-to-r hover:from-purple-50 hover:to-pink-50 hover:border-purple-200 focus:outline-none focus:ring-4 focus:ring-purple-200 transition-all duration-300 transform hover:scale-105"
              >
                <Share2 className="h-4 w-4 mr-2 text-purple-500" />
                Copy Link
              </button>
              
              <a
                href="/"
                className="inline-flex items-center px-4 py-2 border border-transparent shadow-xl text-sm font-semibold rounded-xl text-white bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105"
              >
                Create Your Own
              </a>
            </div>
          </div>
        </div>
      </header>

      {/* Note Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <article className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-white/20">
          <div className="p-10">
            {/* Note Header */}
            <div className="mb-8">
              <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-900 via-purple-900 to-gray-900 bg-clip-text text-transparent mb-6">
                {note.title}
              </h1>
              
              <div className="flex items-center text-base text-gray-600 space-x-6">
                <div className="flex items-center">
                  <Clock className="h-5 w-5 mr-2 text-blue-500" />
                  <span className="font-medium">
                    Updated {new Date(note.updated_at).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
                
                <div className="flex items-center">
                  <Share2 className="h-5 w-5 mr-2 text-emerald-500" />
                  <span className="font-medium bg-emerald-100 text-emerald-700 px-3 py-1 rounded-full text-sm">
                    Public Note
                  </span>
                </div>
              </div>
            </div>

            {/* Note Content */}
            <div className="prose prose-lg prose-gray max-w-none">
              {note.content ? (
                <div className="whitespace-pre-wrap text-gray-800 leading-relaxed text-lg">
                  {note.content}
                </div>
              ) : (
                <div className="text-gray-500 italic text-lg">
                  This note is empty.
                </div>
              )}
            </div>
          </div>
        </article>

        {/* Footer */}
        <div className="mt-12 text-center bg-white/60 backdrop-blur-sm rounded-2xl p-8 shadow-xl border border-white/20">
          <p className="text-lg text-gray-700 mb-6 font-medium">
            Want to create and share your own notes?
          </p>
          <a
            href="/"
            className="inline-flex items-center px-8 py-4 border border-transparent shadow-xl text-lg font-semibold rounded-xl text-white bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105"
          >
            Get Started with Notes App
          </a>
        </div>
      </main>
    </div>
  );
}