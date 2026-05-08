import React, { useState } from 'react';
import { Upload, CheckCircle, Loader } from 'lucide-react';
import Chip from '../components/Chip';

export default function CVAnalysis() {
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisComplete, setAnalysisComplete] = useState(false);

  const handleFileDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type === 'application/pdf') {
      setUploadedFile(file);
      simulateAnalysis();
    }
  };

  const simulateAnalysis = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      setIsAnalyzing(false);
      setAnalysisComplete(true);
    }, 2000);
  };

  const handleFileClick = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.pdf';
    input.addEventListener('change', (e: Event) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (file) {
        setUploadedFile(file);
        simulateAnalysis();
      }
    });
    input.click();
  };

  const frontendSkills = ['React', 'Vue.js', 'HTML/CSS', 'JavaScript'];
  const backendSkills = ['Node.js', 'Python', 'PostgreSQL', 'REST APIs'];
  const softSkills = ['Communication', 'Leadership', 'Problem Solving'];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Upload Your CV</h1>
        <p className="text-gray-600 mt-1">Let us analyze your skills and experience</p>
      </div>

      <div className="max-w-4xl">
        {!uploadedFile ? (
          <div
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleFileDrop}
            className="bg-white rounded-lg border-2 border-dashed border-indigo-300 p-12 text-center hover:border-indigo-500 transition-colors cursor-pointer"
            onClick={handleFileClick}
          >
            <Upload className="mx-auto mb-4 text-indigo-500" size={40} />
            <h2 className="text-xl font-semibold text-gray-900 mb-2">Drop your CV here</h2>
            <p className="text-gray-600 mb-4">or click to browse</p>
            <button
              onClick={handleFileClick}
              className="px-6 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition-colors font-medium"
            >
              Upload CV (PDF)
            </button>
          </div>
        ) : (
          <div>
            {isAnalyzing && (
              <div className="bg-white rounded-lg border border-gray-200 p-8 text-center mb-8">
                <Loader className="mx-auto mb-4 text-indigo-500 animate-spin" size={40} />
                <p className="text-gray-600">Analyzing your CV...</p>
              </div>
            )}

            {analysisComplete && (
              <div>
                <div className="bg-white rounded-lg border border-gray-200 p-8 mb-8">
                  <div className="flex items-start justify-between mb-6">
                    <div>
                      <h2 className="text-2xl font-bold text-gray-900">John Doe</h2>
                      <p className="text-gray-600 mt-1">Senior Full Stack Developer</p>
                    </div>
                    <CheckCircle className="text-green-500" size={32} />
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Education</h3>
                      <p className="text-gray-600">B.S. Computer Science</p>
                      <p className="text-sm text-gray-500">University of Technology, 2018</p>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-2">Experience</h3>
                      <p className="text-gray-600">6+ years in web development</p>
                      <p className="text-sm text-gray-500">React, Node.js, Cloud technologies</p>
                    </div>
                  </div>
                </div>

                {/* Skills Section */}
                <div className="space-y-6">
                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="font-semibold text-gray-900 mb-4">Frontend Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {frontendSkills.map((skill) => (
                        <Chip key={skill} text={skill} category="Frontend" />
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="font-semibold text-gray-900 mb-4">Backend Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {backendSkills.map((skill) => (
                        <Chip key={skill} text={skill} category="Backend" />
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-lg border border-gray-200 p-6">
                    <h3 className="font-semibold text-gray-900 mb-4">Soft Skills</h3>
                    <div className="flex flex-wrap gap-2">
                      {softSkills.map((skill) => (
                        <Chip key={skill} text={skill} category="Soft Skills" />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
