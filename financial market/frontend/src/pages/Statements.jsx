import { Download } from 'lucide-react';
import './Pages.css';

const statements = [
  { month: 'May 2026', type: 'Monthly statement', size: '2.4 MB' },
  { month: 'April 2026', type: 'Monthly statement', size: '2.1 MB' },
  { month: 'March 2026', type: 'Monthly statement', size: '2.5 MB' },
  { month: 'Q1 2026', type: 'Tax summary (1099)', size: '1.8 MB' },
];

const Statements = () => {
  return (
    <div className="page-container animate-fade-in">
      <header className="page-header">
        <div>
          <h1 className="page-title">Statements</h1>
          <p className="page-subtitle">Monthly account summaries and annual tax documents</p>
        </div>
      </header>

      <div className="card">
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Document period</th>
                <th>Document type</th>
                <th className="th-right">File size</th>
                <th className="th-right">Download</th>
              </tr>
            </thead>
            <tbody>
              {statements.map((doc, i) => (
                <tr key={i}>
                  <td className="font-medium">{doc.month}</td>
                  <td className="text-secondary">{doc.type}</td>
                  <td className="td-right mono text-muted">{doc.size}</td>
                  <td className="td-right">
                    <button type="button" className="btn-outline btn-sm">
                      <Download size={14} strokeWidth={1.5} />
                      <span>PDF</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Statements;
