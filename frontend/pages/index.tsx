import { useState } from 'react';
import Head from 'next/head';
import axios from 'axios';

interface TrialContext {
  title: string;
  objectives: string;
  methodology: string;
  results: string;
  conclusion: string;
}

interface GeneratedReport {
  generated_text: string;
  context_used: string;
}

export default function Home() {
  const [formData, setFormData] = useState<TrialContext>({
    title: '',
    objectives: '',
    methodology: '',
    results: '',
    conclusion: '',
  });

  const [generatedReport, setGeneratedReport] = useState<GeneratedReport | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [useSimpleGeneration, setUseSimpleGeneration] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    setGeneratedReport(null);

    try {
      const endpoint = useSimpleGeneration ? '/generate-simple' : '/generate';
      const response = await axios.post(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'}${endpoint}`, formData);
      
      setGeneratedReport(response.data);
    } catch (err: any) {
      console.error('Error generating report:', err);
      setError(err.response?.data?.detail || 'Failed to generate report. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const resetForm = () => {
    setFormData({
      title: '',
      objectives: '',
      methodology: '',
      results: '',
      conclusion: '',
    });
    setGeneratedReport(null);
    setError(null);
  };

  return (
    <>
      <Head>
        <title>Clinical Trial AI Generator</title>
        <meta name="description" content="AI-driven predictive text generator for clinical trial reports" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center py-6">
              <div>
                <h1 className="text-3xl font-bold text-gray-900">Clinical Trial AI Generator</h1>
                <p className="text-gray-600 mt-1">AI-driven predictive text generation for clinical research</p>
              </div>
              <div className="flex items-center space-x-4">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={useSimpleGeneration}
                    onChange={(e) => setUseSimpleGeneration(e.target.checked)}
                    className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
                  />
                  <span className="ml-2 text-sm text-gray-700">Use Simple Generation</span>
                </label>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Input Form */}
            <div className="space-y-6">
              <div className="card">
                <h2 className="text-2xl font-semibold text-gray-900 mb-6">Trial Information</h2>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-2">
                      Trial Title *
                    </label>
                    <input
                      type="text"
                      id="title"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                      required
                      className="input-field"
                      placeholder="Enter the clinical trial title"
                    />
                  </div>

                  <div>
                    <label htmlFor="objectives" className="block text-sm font-medium text-gray-700 mb-2">
                      Study Objectives *
                    </label>
                    <textarea
                      id="objectives"
                      name="objectives"
                      value={formData.objectives}
                      onChange={handleInputChange}
                      required
                      rows={3}
                      className="input-field"
                      placeholder="Describe the primary and secondary objectives of the study"
                    />
                  </div>

                  <div>
                    <label htmlFor="methodology" className="block text-sm font-medium text-gray-700 mb-2">
                      Methodology
                    </label>
                    <textarea
                      id="methodology"
                      name="methodology"
                      value={formData.methodology}
                      onChange={handleInputChange}
                      rows={3}
                      className="input-field"
                      placeholder="Describe the study design, population, and procedures"
                    />
                  </div>

                  <div>
                    <label htmlFor="results" className="block text-sm font-medium text-gray-700 mb-2">
                      Results
                    </label>
                    <textarea
                      id="results"
                      name="results"
                      value={formData.results}
                      onChange={handleInputChange}
                      rows={3}
                      className="input-field"
                      placeholder="Enter preliminary or final results if available"
                    />
                  </div>

                  <div>
                    <label htmlFor="conclusion" className="block text-sm font-medium text-gray-700 mb-2">
                      Conclusion
                    </label>
                    <textarea
                      id="conclusion"
                      name="conclusion"
                      value={formData.conclusion}
                      onChange={handleInputChange}
                      rows={3}
                      className="input-field"
                      placeholder="Enter conclusions or key findings"
                    />
                  </div>

                  <div className="flex space-x-4">
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="btn-primary flex-1 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {isLoading ? (
                        <div className="flex items-center justify-center">
                          <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                          Generating Report...
                        </div>
                      ) : (
                        'Generate AI Report'
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="btn-secondary"
                    >
                      Reset
                    </button>
                  </div>
                </form>
              </div>

              {error && (
                <div className="card bg-red-50 border-red-200">
                  <div className="flex">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <div className="ml-3">
                      <h3 className="text-sm font-medium text-red-800">Error</h3>
                      <p className="text-sm text-red-700 mt-1">{error}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Generated Report */}
            <div className="space-y-6">
              <div className="card">
                <h2 className="text-2xl font-semibold text-gray-900 mb-6">Generated Report</h2>
                
                {generatedReport ? (
                  <div className="space-y-4">
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h3 className="text-sm font-medium text-gray-700 mb-2">Context Used:</h3>
                      <p className="text-sm text-gray-600 whitespace-pre-line">{generatedReport.context_used}</p>
                    </div>
                    
                    <div className="bg-blue-50 rounded-lg p-4">
                      <h3 className="text-sm font-medium text-blue-700 mb-2">AI Generated Report:</h3>
                      <div className="prose prose-sm max-w-none">
                        <pre className="whitespace-pre-wrap text-sm text-blue-800 font-mono bg-white p-3 rounded border">
                          {generatedReport.generated_text}
                        </pre>
                      </div>
                    </div>
                    
                    <div className="flex space-x-3">
                      <button
                        onClick={() => navigator.clipboard.writeText(generatedReport.generated_text)}
                        className="btn-secondary text-sm"
                      >
                        Copy Report
                      </button>
                      <button
                        onClick={() => {
                          const blob = new Blob([generatedReport.generated_text], { type: 'text/plain' });
                          const url = URL.createObjectURL(blob);
                          const a = document.createElement('a');
                          a.href = url;
                          a.download = `clinical-trial-report-${Date.now()}.txt`;
                          a.click();
                          URL.revokeObjectURL(url);
                        }}
                        className="btn-secondary text-sm"
                      >
                        Download
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <div className="mx-auto h-12 w-12 text-gray-400">
                      <svg fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                    </div>
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No report generated</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Fill out the form and click "Generate AI Report" to create a clinical trial report.
                    </p>
                  </div>
                )}
              </div>

              {/* Info Card */}
              <div className="card bg-blue-50 border-blue-200">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                      <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <div className="ml-3">
                    <h3 className="text-sm font-medium text-blue-800">How it works</h3>
                    <div className="mt-2 text-sm text-blue-700">
                      <p>1. Fill in the trial information (title and objectives are required)</p>
                      <p>2. Choose between AI-powered generation or simple template-based generation</p>
                      <p>3. Click "Generate AI Report" to create a comprehensive clinical trial report</p>
                      <p>4. Copy or download the generated report for your use</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="text-center text-gray-500">
              <p>&copy; 2024 Clinical Trial AI Generator. Built with Next.js, FastAPI, and AI.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
