
import React from 'react';
import { X, Download, Shield, Printer } from 'lucide-react';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  documentDetails: any;
}

const PoliceReportModal: React.FC<Props> = ({ isOpen, onClose, documentDetails }) => {
  if (!isOpen) return null;

  const date = new Date().toLocaleDateString('en-GB');

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-3xl max-h-[90vh] overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-6 border-b flex justify-between items-center bg-gray-50">
          <div className="flex items-center space-x-2">
            <Shield className="w-6 h-6 text-blue-700" />
            <h2 className="text-xl font-bold text-gray-900">Police Complaint Generator</h2>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-gray-200 rounded-full transition-colors">
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Content - The "Document" */}
        <div className="p-8 md:p-12 overflow-y-auto flex-1 font-serif text-gray-800 bg-[#fdfdfd]">
           <div className="border-4 border-double border-gray-200 p-8 min-h-[600px] relative">
              {/* Watermark */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-[0.03]">
                 <Shield className="w-96 h-96" />
              </div>

              <div className="text-center mb-10">
                <h3 className="text-2xl font-bold uppercase tracking-widest text-gray-900 underline underline-offset-8">Report of Lost Document</h3>
                <p className="text-xs text-gray-500 mt-2 font-sans tracking-widest uppercase">Department of Public Safety & Civil Registry</p>
              </div>

              <div className="flex justify-between mb-8 text-sm">
                <div>
                  <p className="font-bold">TO:</p>
                  <p>The Officer in Charge (OIC),</p>
                  <p>Police Station - {documentDetails?.district || 'Generic'},</p>
                  <p>Sri Lanka.</p>
                </div>
                <div className="text-right">
                  <p><span className="font-bold">Date:</span> {date}</p>
                  <p><span className="font-bold">Ref No:</span> DF-{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                </div>
              </div>

              <div className="space-y-6 text-base leading-relaxed">
                <p>Respected Sir/Madam,</p>
                
                <p>
                  I, <span className="font-bold border-b border-gray-300 px-1">{documentDetails?.ownerName || '[NAME]'}</span>, 
                  resident of <span className="font-bold border-b border-gray-300 px-1">{documentDetails?.district || '[DISTRICT]'}</span>, 
                  hereby lodge a formal complaint regarding the loss of my official 
                  <span className="font-bold border-b border-gray-300 px-1"> {documentDetails?.type || '[DOCUMENT TYPE]'}</span>.
                </p>

                <div className="bg-gray-50 p-4 border border-gray-200 space-y-2">
                  <p><span className="font-bold w-40 inline-block">Document Number:</span> {documentDetails?.idNumber || '[ID NUMBER]'}</p>
                  <p><span className="font-bold w-40 inline-block">Estimated Loss Date:</span> 24th October 2023</p>
                  <p><span className="font-bold w-40 inline-block">Location of Loss:</span> Vicinity of {documentDetails?.district || '[LOCATION]'}</p>
                </div>

                <p>
                  I am reporting this to prevent any misuse of the said document and to facilitate 
                  the issuance of a duplicate/new document from the relevant department. I declare that 
                  the above information is true to the best of my knowledge.
                </p>

                <div className="pt-12 flex justify-between items-end">
                   <div className="text-center">
                      <div className="h-1 bg-gray-300 w-40 mb-2"></div>
                      <p className="text-xs font-bold uppercase">Applicant Signature</p>
                   </div>
                   <div className="text-center">
                      <div className="border-2 border-gray-200 w-24 h-24 mb-2 flex items-center justify-center text-[10px] text-gray-400 font-sans italic">
                         Officer Seal
                      </div>
                      <p className="text-xs font-bold uppercase">Authorized Stamp</p>
                   </div>
                </div>
              </div>
           </div>
        </div>

        {/* Footer Actions */}
        <div className="p-6 border-t flex justify-end space-x-4 bg-gray-50">
          <button className="flex items-center space-x-2 px-6 py-2.5 rounded-xl border border-gray-300 font-semibold hover:bg-gray-100 transition-colors">
            <Printer className="w-4 h-4" />
            <span>Print</span>
          </button>
          <button className="flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-500/30">
            <Download className="w-4 h-4" />
            <span>Download PDF</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PoliceReportModal;
