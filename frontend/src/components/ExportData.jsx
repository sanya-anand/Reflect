import React, { useState } from 'react';
import api from '../api/axios';
import { Download, FileText, FileDown, Loader2 } from 'lucide-react';
import toast from 'react-hot-toast';

const ExportData = () => {
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async (format) => {
    try {
      setIsExporting(true);
      
      const res = await api.get(`/api/export/${format}`, {
        responseType: 'blob' // Important for file downloads
      });

      // Create a download link and click it
      const url = window.URL.createObjectURL(new Blob([res.data]));
      const link = document.createElement('a');
      link.href = url;
      
      const ext = format === 'pdf' ? 'pdf' : format === 'markdown' ? 'md' : 'txt';
      link.setAttribute('download', `reflect_journals.${ext}`);
      
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
      
      toast.success(`Successfully exported as ${format.toUpperCase()}`);
    } catch (error) {
      toast.error(`Failed to export data`);
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="glass-card p-8 rounded-2xl">
      <h3 className="text-xl font-bold text-text mb-2 flex items-center">
        <Download className="mr-2 text-primary" /> Export Your Data
      </h3>
      <p className="text-textMuted mb-6">
        Download your entire journal history. Your data is yours to keep.
      </p>
      
      <div className="flex flex-col sm:flex-row gap-4">
        <button 
          onClick={() => handleExport('pdf')}
          disabled={isExporting}
          className="btn-primary flex-1 flex justify-center items-center py-3"
        >
          {isExporting ? <Loader2 className="animate-spin mr-2" /> : <FileDown className="mr-2" />}
          Export as PDF
        </button>
        
        <button 
          onClick={() => handleExport('markdown')}
          disabled={isExporting}
          className="btn-secondary flex-1 flex justify-center items-center py-3"
        >
          {isExporting ? <Loader2 className="animate-spin mr-2" /> : <FileText className="mr-2" />}
          Export as Markdown
        </button>
      </div>
    </div>
  );
};

export default ExportData;
