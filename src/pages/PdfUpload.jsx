import React, { useState, useEffect } from 'react';
import api from '../services/api';
import { useToast } from '../context/ToastContext';
import { FileUp, FileText, Sparkles, Loader2, Trash2, CheckCircle, BookOpen } from 'lucide-react';

const PdfUpload = () => {
  const [pdfs, setPdfs] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [summarizingId, setSummarizingId] = useState(null);
  const [selectedPdf, setSelectedPdf] = useState(null);
  const [summary, setSummary] = useState('');

  const { showToast } = useToast();

  useEffect(() => {
    fetchPdfs();
  }, []);

  const fetchPdfs = async () => {
    try {
      const res = await api.get('/pdf/list');
      if (res.data) setPdfs(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.name.toLowerCase().endsWith('.pdf')) {
      showToast('Please select a valid PDF file.', 'error');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    setUploading(true);
    try {
      const res = await api.post('/pdf/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      showToast('PDF uploaded & text extracted successfully!', 'success');
      fetchPdfs();
      if (res.data) {
        handleSummarize(res.data.id);
      }
    } catch (err) {
      showToast(err || 'Failed to upload PDF', 'error');
    } finally {
      setUploading(false);
    }
  };

  const handleSummarize = async (pdfId) => {
    setSummarizingId(pdfId);
    try {
      const res = await api.post('/pdf/summary', { pdfId });
      if (res.data?.summary) {
        setSummary(res.data.summary);
        const pdf = pdfs.find((p) => p.id === pdfId);
        setSelectedPdf(pdf);
        showToast('AI Summary generated successfully!', 'success');
      }
    } catch (err) {
      showToast(err || 'Failed to generate summary', 'error');
    } finally {
      setSummarizingId(null);
    }
  };

  const handleDelete = async (pdfId) => {
    try {
      await api.delete(`/pdf/${pdfId}`);
      showToast('PDF deleted', 'info');
      setPdfs((prev) => prev.filter((p) => p.id !== pdfId));
      if (selectedPdf?.id === pdfId) {
        setSelectedPdf(null);
        setSummary('');
      }
    } catch (err) {
      showToast('Failed to delete PDF', 'error');
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-black text-white flex items-center gap-2">
          <FileUp className="w-6 h-6 text-purple-400" /> PDF Upload & Summarizer
        </h1>
        <p className="text-xs text-slate-400 mt-1">
          Upload textbook chapters or research papers. Apache PDFBox extracts the text and Utkarsh Intelligence produces key takeaways.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Upload & Files List */}
        <div className="space-y-6">
          {/* Uploader Box */}
          <div className="glass-panel p-6 rounded-3xl border border-dashed border-purple-500/40 text-center hover:border-purple-500 transition-colors relative">
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              disabled={uploading}
            />
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-purple-400 flex items-center justify-center mx-auto mb-3">
              {uploading ? <Loader2 className="w-6 h-6 animate-spin" /> : <FileUp className="w-6 h-6" />}
            </div>
            <h3 className="font-bold text-sm text-white mb-1">
              {uploading ? 'Processing PDF Text...' : 'Click or Drag PDF Here'}
            </h3>
            <p className="text-[11px] text-slate-400">Supports PDF files up to 20MB</p>
          </div>

          {/* List of Uploaded PDFs */}
          <div className="glass-panel p-6 rounded-3xl border border-slate-800">
            <h3 className="font-bold text-sm text-white mb-4 flex items-center gap-2">
              <FileText className="w-4 h-4 text-brand-400" /> Uploaded Documents ({pdfs.length})
            </h3>

            {pdfs.length === 0 ? (
              <p className="text-xs text-slate-500 text-center py-4">No PDFs uploaded yet.</p>
            ) : (
              <div className="space-y-3">
                {pdfs.map((pdf) => (
                  <div
                    key={pdf.id}
                    className={`p-3 rounded-2xl border transition-all text-xs flex items-center justify-between ${
                      selectedPdf?.id === pdf.id
                        ? 'bg-purple-900/30 border-purple-500/50 text-white'
                        : 'glass-card border-slate-800 text-slate-300'
                    }`}
                  >
                    <div className="truncate pr-2">
                      <div className="font-semibold truncate">{pdf.fileName}</div>
                      <div className="text-[10px] text-slate-500">
                        Uploaded {new Date(pdf.uploadedAt).toLocaleDateString()}
                      </div>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => handleSummarize(pdf.id)}
                        disabled={summarizingId === pdf.id}
                        className="px-2.5 py-1 rounded-lg bg-brand-600/30 hover:bg-brand-600 text-brand-300 hover:text-white font-medium text-[11px] transition-colors flex items-center gap-1"
                      >
                        {summarizingId === pdf.id ? (
                          <Loader2 className="w-3 h-3 animate-spin" />
                        ) : (
                          <Sparkles className="w-3 h-3 text-brand-400" />
                        )}
                        Summary
                      </button>
                      <button
                        onClick={() => handleDelete(pdf.id)}
                        className="p-1 rounded-lg hover:bg-rose-500/20 text-slate-400 hover:text-rose-400 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* AI Summary View Panel */}
        <div className="lg:col-span-2 glass-panel p-6 md:p-8 rounded-3xl border border-slate-800 min-h-[400px]">
          {summary ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-purple-400" />
                  <h3 className="font-bold text-base text-white">AI Summary Breakdown</h3>
                </div>
                <span className="text-[11px] bg-purple-500/20 text-purple-300 border border-purple-500/30 px-3 py-1 rounded-full font-medium">
                  {selectedPdf?.fileName}
                </span>
              </div>

              <div className="text-xs text-slate-300 leading-relaxed whitespace-pre-wrap font-sans bg-slate-900/60 p-6 rounded-2xl border border-slate-800">
                {summary}
              </div>
            </div>
          ) : (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-500">
              <Sparkles className="w-12 h-12 text-slate-700 mb-3" />
              <h4 className="font-bold text-sm text-slate-300">No PDF Selected for Summary</h4>
              <p className="text-xs max-w-sm mt-1">
                Upload a PDF file or click "Summary" on any uploaded document to view instant key takeaways.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PdfUpload;
