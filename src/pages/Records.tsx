import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, Search, Lock, Download, Eye, X, 
  FileText, Filter, Upload, Shield
} from 'lucide-react';
import { MedicalRecord, RecordCategory } from '../types';
import { getCategoryIcon, getCategoryLabel, getCategoryColor } from '../store/appStore';

interface RecordsProps {
  records: MedicalRecord[];
  onAddRecord: (record: Omit<MedicalRecord, 'id' | 'ipfsHash' | 'encrypted' | 'createdAt'>) => void;
}

export default function Records({ records, onAddRecord }: RecordsProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null);

  const filteredRecords = records.filter(r => {
    const matchesSearch = r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          r.doctor.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || r.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const categories: { value: string; label: string }[] = [
    { value: 'all', label: 'All Records' },
    { value: 'diagnosis', label: '🔬 Diagnosis' },
    { value: 'lab_results', label: '🧪 Lab Results' },
    { value: 'prescription', label: '💊 Prescription' },
    { value: 'imaging', label: '📷 Imaging' },
    { value: 'vaccination', label: '💉 Vaccination' },
    { value: 'allergy', label: '⚠️ Allergy' },
    { value: 'surgery', label: '🏥 Surgery' },
    { value: 'other', label: '📋 Other' },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>Medical Records</h1>
          <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
            {records.length} records stored on IPFS • All encrypted with AES-256
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-white transition-all hover:opacity-90"
          style={{ background: 'linear-gradient(135deg, #2b8fff, #1470f5)' }}
        >
          <Plus size={18} />
          Add Record
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            placeholder="Search records..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 rounded-lg text-sm outline-none transition-all"
            style={{ 
              backgroundColor: 'var(--bg-card)', 
              border: '1px solid var(--border-color)',
              color: 'var(--text-primary)'
            }}
          />
        </div>
        <div className="relative">
          <Filter size={16} className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
          <select
            value={selectedCategory}
            onChange={e => setSelectedCategory(e.target.value)}
            className="pl-9 pr-8 py-2.5 rounded-lg text-sm outline-none appearance-none cursor-pointer"
            style={{ 
              backgroundColor: 'var(--bg-card)', 
              border: '1px solid var(--border-color)',
              color: 'var(--text-primary)'
            }}
          >
            {categories.map(cat => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Records Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredRecords.map((record, i) => (
          <motion.div
            key={record.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="p-4 rounded-xl cursor-pointer transition-all hover:scale-[1.02] group"
            style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
            onClick={() => setSelectedRecord(record)}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg"
                   style={{ backgroundColor: `${getCategoryColor(record.category)}15` }}>
                {getCategoryIcon(record.category)}
              </div>
              <div className="flex items-center gap-1.5">
                <Lock size={12} style={{ color: '#10b981' }} />
                <span className="text-xs" style={{ color: '#10b981' }}>Encrypted</span>
              </div>
            </div>
            <h3 className="font-medium text-sm mb-1 group-hover:underline" style={{ color: 'var(--text-primary)' }}>
              {record.title}
            </h3>
            <p className="text-xs mb-3" style={{ color: 'var(--text-muted)' }}>
              {record.description.substring(0, 80)}...
            </p>
            <div className="flex items-center justify-between">
              <span className="px-2 py-0.5 rounded text-xs font-medium" 
                    style={{ backgroundColor: `${getCategoryColor(record.category)}15`, color: getCategoryColor(record.category) }}>
                {getCategoryLabel(record.category)}
              </span>
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>{record.date}</span>
            </div>
            <div className="mt-3 pt-3 flex items-center justify-between" style={{ borderTop: '1px solid var(--border-color)' }}>
              <div>
                <p className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>{record.doctor}</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{record.hospital}</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-mono" style={{ color: 'var(--text-muted)' }}>{record.ipfsHash.substring(0, 10)}...</p>
                <p className="text-xs" style={{ color: 'var(--text-muted)' }}>{record.fileSize}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {filteredRecords.length === 0 && (
        <div className="text-center py-12">
          <FileText size={48} className="mx-auto mb-4" style={{ color: 'var(--text-muted)' }} />
          <p className="font-medium" style={{ color: 'var(--text-secondary)' }}>No records found</p>
          <p className="text-sm" style={{ color: 'var(--text-muted)' }}>Try adjusting your search or filters</p>
        </div>
      )}

      {/* Add Record Modal */}
      <AnimatePresence>
        {showAddModal && (
          <AddRecordModal onClose={() => setShowAddModal(false)} onAdd={onAddRecord} />
        )}
      </AnimatePresence>

      {/* Record Detail Modal */}
      <AnimatePresence>
        {selectedRecord && (
          <RecordDetailModal record={selectedRecord} onClose={() => setSelectedRecord(null)} />
        )}
      </AnimatePresence>
    </div>
  );
}

function AddRecordModal({ onClose, onAdd }: { onClose: () => void; onAdd: (record: Omit<MedicalRecord, 'id' | 'ipfsHash' | 'encrypted' | 'createdAt'>) => void }) {
  const [form, setForm] = useState({
    title: '',
    category: 'other' as RecordCategory,
    date: new Date().toISOString().split('T')[0],
    doctor: '',
    hospital: '',
    description: '',
    fileSize: '1.0 MB',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAdd(form);
    onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl p-6 max-h-[90vh] overflow-y-auto"
        style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>Add Medical Record</h2>
          <button onClick={onClose} style={{ color: 'var(--text-muted)' }}><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Title</label>
            <input
              type="text"
              required
              value={form.title}
              onChange={e => setForm({ ...form, title: e.target.value })}
              className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
              style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
              placeholder="e.g., Annual Blood Work"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Category</label>
              <select
                value={form.category}
                onChange={e => setForm({ ...form, category: e.target.value as RecordCategory })}
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
                style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
              >
                <option value="diagnosis">🔬 Diagnosis</option>
                <option value="lab_results">🧪 Lab Results</option>
                <option value="prescription">💊 Prescription</option>
                <option value="imaging">📷 Imaging</option>
                <option value="surgery">🏥 Surgery</option>
                <option value="vaccination">💉 Vaccination</option>
                <option value="allergy">⚠️ Allergy</option>
                <option value="other">📋 Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Date</label>
              <input
                type="date"
                required
                value={form.date}
                onChange={e => setForm({ ...form, date: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
                style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Doctor</label>
              <input
                type="text"
                required
                value={form.doctor}
                onChange={e => setForm({ ...form, doctor: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
                style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                placeholder="Dr. Name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Hospital</label>
              <input
                type="text"
                required
                value={form.hospital}
                onChange={e => setForm({ ...form, hospital: e.target.value })}
                className="w-full px-3 py-2.5 rounded-lg text-sm outline-none"
                style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
                placeholder="Hospital name"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>Description</label>
            <textarea
              required
              value={form.description}
              onChange={e => setForm({ ...form, description: e.target.value })}
              rows={3}
              className="w-full px-3 py-2.5 rounded-lg text-sm outline-none resize-none"
              style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', color: 'var(--text-primary)' }}
              placeholder="Brief description of the record..."
            />
          </div>

          {/* Upload area */}
          <div className="border-2 border-dashed rounded-xl p-6 text-center" style={{ borderColor: 'var(--border-color)' }}>
            <Upload size={32} className="mx-auto mb-2" style={{ color: 'var(--text-muted)' }} />
            <p className="text-sm font-medium" style={{ color: 'var(--text-secondary)' }}>Drop files here or click to upload</p>
            <p className="text-xs mt-1" style={{ color: 'var(--text-muted)' }}>PDF, DICOM, JPG up to 50MB • Will be encrypted before upload</p>
          </div>

          <div className="p-3 rounded-lg" style={{ backgroundColor: 'rgba(43, 143, 255, 0.08)', border: '1px solid rgba(43, 143, 255, 0.2)' }}>
            <p className="text-xs flex items-center gap-2" style={{ color: 'var(--text-secondary)' }}>
              <Shield size={14} style={{ color: '#2b8fff' }} />
              File will be encrypted with AES-256-GCM before being stored on IPFS. Only you and granted doctors can decrypt.
            </p>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 rounded-lg font-medium transition-all"
              style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-secondary)', border: '1px solid var(--border-color)' }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 py-2.5 rounded-lg font-medium text-white transition-all hover:opacity-90"
              style={{ background: 'linear-gradient(135deg, #2b8fff, #1470f5)' }}
            >
              Upload & Encrypt
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  );
}

function RecordDetailModal({ record, onClose }: { record: MedicalRecord; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0, 0, 0, 0.7)', backdropFilter: 'blur(4px)' }}
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-lg rounded-2xl p-6"
        style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-color)' }}
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl"
                 style={{ backgroundColor: `${getCategoryColor(record.category)}15` }}>
              {getCategoryIcon(record.category)}
            </div>
            <div>
              <h2 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>{record.title}</h2>
              <span className="px-2 py-0.5 rounded text-xs font-medium" 
                    style={{ backgroundColor: `${getCategoryColor(record.category)}15`, color: getCategoryColor(record.category) }}>
                {getCategoryLabel(record.category)}
              </span>
            </div>
          </div>
          <button onClick={onClose} style={{ color: 'var(--text-muted)' }}><X size={20} /></button>
        </div>

        <div className="space-y-4">
          <div className="p-4 rounded-xl" style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
            <h3 className="text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>Description</h3>
            <p className="text-sm" style={{ color: 'var(--text-primary)' }}>{record.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-3 rounded-lg" style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
              <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>Doctor</p>
              <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{record.doctor}</p>
            </div>
            <div className="p-3 rounded-lg" style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
              <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>Hospital</p>
              <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{record.hospital}</p>
            </div>
            <div className="p-3 rounded-lg" style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
              <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>Date</p>
              <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{record.date}</p>
            </div>
            <div className="p-3 rounded-lg" style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
              <p className="text-xs mb-1" style={{ color: 'var(--text-muted)' }}>File Size</p>
              <p className="text-sm font-medium" style={{ color: 'var(--text-primary)' }}>{record.fileSize}</p>
            </div>
          </div>

          {/* IPFS Info */}
          <div className="p-4 rounded-xl" style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)' }}>
            <h3 className="text-sm font-medium mb-2" style={{ color: 'var(--text-secondary)' }}>IPFS Storage</h3>
            <div className="flex items-center gap-2 mb-2">
              <Lock size={14} style={{ color: '#10b981' }} />
              <span className="text-xs" style={{ color: '#10b981' }}>AES-256-GCM Encrypted</span>
            </div>
            <p className="text-xs font-mono p-2 rounded" style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-muted)' }}>
              {record.ipfsHash}
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg font-medium text-sm transition-all"
                    style={{ backgroundColor: 'var(--bg-secondary)', color: 'var(--text-primary)', border: '1px solid var(--border-color)' }}>
              <Eye size={16} />
              Decrypt & View
            </button>
            <button className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg font-medium text-sm text-white transition-all hover:opacity-90"
                    style={{ background: 'linear-gradient(135deg, #2b8fff, #1470f5)' }}>
              <Download size={16} />
              Download
            </button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
