import React, { useState } from 'react';
import { Upload, FileText, X, CheckCircle } from 'lucide-react';
interface FileUploadProps {
  file: File | null;
  setFile: (file: File | null) => void;
}
export default function FileUpload({file,setFile}:FileUploadProps) {

  const [isDragging, setIsDragging] = useState<boolean>(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.type === 'application/pdf') {
      setFile(selectedFile);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    
    const droppedFile = e.dataTransfer.files?.[0];
    if (droppedFile && droppedFile.type === 'application/pdf') {
      setFile(droppedFile);
    }
  };

  const removeFile = () => {
    setFile(null);
  };

  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
  };

  return (
    <div className="">
      <div className="w-full">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Upload Your Resume</h2>
        <p className="text-gray-600 mb-6">PDF files only, up to 10MB</p>

        {!file ? (
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative border-2 border-dashed rounded-xl p-8 transition-all duration-200 cursor-pointer ${
              isDragging
                ? 'border-blue-500 bg-blue-50'
                : 'border-gray-300 bg-white hover:border-gray-400 hover:bg-gray-50'
            }`}
          >
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            />
            
            <div className="flex flex-col items-center text-center">
              <div className={` rounded-full flex items-center justify-center mb-4 transition-colors ${
                isDragging ? 'bg-blue-100' : 'bg-gray-100'
              }`}>
                <Upload className={`w-8 h-8 ${isDragging ? 'text-blue-600' : 'text-gray-500'}`} />
              </div>
              
              <p className="text-lg font-semibold text-gray-700 mb-2">
                {isDragging ? 'Drop your PDF here' : 'Drop your PDF here, or browse'}
              </p>
              
              <p className="text-sm text-gray-500 mb-4">
                Supports: PDF (Max 10MB)
              </p>
              
              <button className="px-6 py-2.5 bg-slate-950 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors">
                Browse Files
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white border-2 border-green-200 rounded-xl p-16 transition-all duration-200 ">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <FileText className="w-6 h-6 text-green-600" />
              </div>
              
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2 mb-1">
                  <p className="font-semibold text-gray-800 truncate">{file.name}</p>
                  <CheckCircle className="w-5 h-5 text-green-600 flex-shrink-0" />
                </div>
                
                <p className="text-sm text-gray-500 mb-3">{formatFileSize(file.size)}</p>
                
                <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                  <div className="bg-green-600 h-2 rounded-full w-full transition-all duration-500"></div>
                </div>
                
                <div className="flex items-center gap-3">
                  <span className="text-sm text-green-600 font-medium">Upload complete</span>
                  <button
                    onClick={removeFile}
                    className="text-sm text-red-600 hover:text-red-700 font-medium flex items-center gap-1"
                  >
                    <X className="w-4 h-4" />
                    Remove
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        <p className="text-xs text-gray-500 mt-4 text-center">
          Your file is secure and will only be used for resume analysis
        </p>
      </div>
    </div>
  );
}