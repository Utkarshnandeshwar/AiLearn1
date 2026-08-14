import React, { useState, useEffect, useRef } from 'react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import html2pdf from 'html2pdf.js';
import { FileText, Sparkles, Download, Copy, Trash2, Loader2, BookOpen } from 'lucide-react';

const NotesGenerator = () => {
  const [topic, setTopic] = useState('');
  const [details, setDetails] = useState('');
  const [generating, setGenerating] = useState(false);
  const [notesList, setNotesList] = useState([]);
  const [activeNote, setActiveNote] = useState(null);

  const { showToast } = useToast();
  const noteRef = useRef(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      const res = await api.get('/notes/list');
      if (res.data) {
        setNotesList(res.data);
        if (res.data.length > 0 && !activeNote) {
          setActiveNote(res.data[0]);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!topic.trim()) {
      showToast('Please enter a topic', 'error');
      return;
    }

    setGenerating(true);
    try {
      const res = await api.post('/notes/generate', { topic, additionalDetails: details });
      if (res.data) {
        showToast('Structured notes generated!', 'success');
        setActiveNote(res.data);
        fetchNotes();
        setTopic('');
        setDetails('');
      }
    } catch (err) {
      showToast(err || 'Failed to generate notes', 'error');
    } finally {
      setGenerating(false);
    }
  };

  const exportToPdf = () => {
    if (!noteRef.current || !activeNote) return;
    const opt = {
      margin: 0.5,
      filename: `${activeNote.title.replace(/\s+/g, '_')}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'in', format: 'letter', orientation: 'portrait' }
    };
    const pdfExporter = typeof html2pdf === 'function' ? html2pdf : html2pdf.default;
    if (pdfExporter) {
      pdfExporter().set(opt).from(noteRef.current).save();
      showToast('PDF download initiated!', 'success');
    }
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/notes/${id}`);
      showToast('Note deleted', 'info');
      setNotesList((prev) => prev.filter((n) => n.id !== id));
      if (activeNote?.id === id) setActiveNote(null);
    } catch (err) {
      showToast('Failed to delete note', 'error');
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in">
      <div>
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <FileText className="w-6 h-6 text-brand-400" /> AI Notes Generator
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Type any concept or exam syllabus topic to generate clean, structured study notes with PDF export.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form & Previous Notes */}
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-3xl border border-slate-800">
            <h3 className="font-bold text-sm text-white mb-4 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-brand-400" /> Generate New Notes
            </h3>

            <form onSubmit={handleGenerate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Study Topic</label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. Quantum Entanglement, Organic Chemistry"
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500"
                  required
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Focus Details (Optional)</label>
                <textarea
                  value={details}
                  onChange={(e) => setDetails(e.target.value)}
                  placeholder="e.g. Include key formulas, 3 real-world examples, and exam review points..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-brand-500 h-20 resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={generating}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-brand-600 to-purple-600 hover:from-brand-500 hover:to-purple-500 text-white font-bold text-xs shadow-lg shadow-brand-500/20 flex items-center justify-center gap-2 transition-all disabled:opacity-50"
              >
                {generating ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                {generating ? 'Formulating Notes...' : 'Generate Notes'}
              </button>
            </form>
          </div>

          {/* Saved Notes History */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-800">
            <h3 className="font-bold text-sm text-white mb-3">Saved Notes Library ({notesList.length})</h3>
            <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
              {notesList.map((n) => (
                <div
                  key={n.id}
                  onClick={() => setActiveNote(n)}
                  className={`p-3 rounded-2xl border text-xs cursor-pointer flex items-center justify-between transition-all ${
                    activeNote?.id === n.id
                      ? 'bg-brand-900/30 border-brand-500/50 text-white font-semibold'
                      : 'glass-card border-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <span className="truncate pr-2">{n.title}</span>
                  <button
                    onClick={(e) => { e.stopPropagation(); handleDelete(n.id); }}
                    className="text-slate-500 hover:text-rose-400 transition-colors p-1"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Notes Preview & Export */}
        <div className="lg:col-span-2 glass-panel p-6 md:p-8 rounded-3xl border border-slate-800 flex flex-col justify-between">
          {activeNote ? (
            <div>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-800">
                <div>
                  <h2 className="text-lg font-bold text-white">{activeNote.title}</h2>
                  <span className="text-[10px] text-slate-400">Created {new Date(activeNote.createdAt).toLocaleDateString()}</span>
                </div>
                <button
                  onClick={exportToPdf}
                  className="px-4 py-2 rounded-xl bg-emerald-600/20 text-emerald-400 border border-emerald-500/30 hover:bg-emerald-600 hover:text-white text-xs font-bold transition-all flex items-center gap-2"
                >
                  <Download className="w-4 h-4" /> Download PDF
                </button>
              </div>

              <div ref={noteRef} className="p-6 bg-slate-900/90 text-slate-200 rounded-2xl border border-slate-800 text-xs leading-relaxed whitespace-pre-wrap font-sans">
                {activeNote.content}
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-500">
              <BookOpen className="w-12 h-12 text-slate-700 mb-3" />
              <h4 className="font-bold text-sm text-slate-300">No Note Selected</h4>
              <p className="text-xs max-w-sm mt-1">Generate a new note above or choose an existing document from your library.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NotesGenerator;
