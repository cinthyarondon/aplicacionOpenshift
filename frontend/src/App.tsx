// frontend/src/App.tsx
import React, { useState, useEffect } from 'react';
import './App.css';

interface WO {
  _id: string;
  cluster: string;
  wo: string;
  microservice: string;
  namespace: string;
  repositoryLink: string;
  pullRequestId: string;
  analystName: string;
  reviewStatus: string;
  change?: string;
  comments: Array<{
    text: string;
    author: string;
    createdAt: string;
  }>;
  createdAt: string;
}

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

function App() {
  const [wos, setWos] = useState<WO[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    cluster: 'OpenShift ARO',
    wo: '',
    microservice: '',
    namespace: '',
    repositoryLink: '',
    pullRequestId: '',
    analystName: '',
    reviewStatus: 'Pendiente',
    change: ''
  });

  const loadWOs = async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(`${API_BASE_URL}/api/wo`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      setWos(data.data || []);
    } catch (err) {
      console.error('Error loading WOs:', err);
      setError('Error al cargar las Work Orders');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch(`${API_BASE_URL}/api/wo`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setShowForm(false);
        setFormData({
          cluster: 'OpenShift ARO',
          wo: '',
          microservice: '',
          namespace: '',
          repositoryLink: '',
          pullRequestId: '',
          analystName: '',
          reviewStatus: 'Pendiente',
          change: ''
        });
        loadWOs();
      } else {
        setError('Error al crear la Work Order');
      }
    } catch (err) {
      console.error('Error creating WO:', err);
      setError('Error al crear la Work Order');
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  useEffect(() => {
    loadWOs();
  }, []);

  return (
    <div className="App">
      <header className="app-header">
        <h1>Control de cambios</h1>
        <p>Sistema de seguimiento de Work Orders</p>
        <button className="btn-primary" onClick={() => setShowForm(true)}>
          + Nueva WO
        </button>
      </header>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      <main className="main-content">
        <h2>Work Orders</h2>
        
        {loading ? (
          <div className="loading">Cargando...</div>
        ) : wos.length === 0 ? (
          <div className="empty-state">
            <p>No hay Work Orders registradas</p>
            <button className="btn-secondary" onClick={() => setShowForm(true)}>
              Crear primera WO
            </button>
          </div>
        ) : (
          <div className="wo-grid">
            {wos.map((wo) => (
              <div key={wo._id} className="wo-card">
                <div className="wo-header">
                  <h3>{wo.wo}</h3>
                  <span className={`status-badge status-${wo.reviewStatus.toLowerCase().replace(' ', '-')}`}>
                    {wo.reviewStatus}
                  </span>
                </div>
                <div className="wo-details">
                  <p><strong>Microservicio:</strong> {wo.microservice}</p>
                  <p><strong>Namespace:</strong> {wo.namespace}</p>
                  <p><strong>Cluster:</strong> {wo.cluster}</p>
                  <p><strong>Analista:</strong> {wo.analystName}</p>
                  <p><strong>Comentarios:</strong> {wo.comments.length}</p>
                </div>
                <div className="wo-footer">
                  <small>Creado: {new Date(wo.createdAt).toLocaleDateString()}</small>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {showForm && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Nueva Work Order</h3>
              <button className="close-btn" onClick={() => setShowForm(false)}>×</button>
            </div>
            
            <form onSubmit={handleSubmit} className="wo-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Cluster</label>
                  <select name="cluster" value={formData.cluster} onChange={handleInputChange} required>
                    <option value="OpenShift ARO">OpenShift ARO</option>
                    <option value="On-Premise">On-Premise</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>WO</label>
                  <input type="text" name="wo" value={formData.wo} onChange={handleInputChange} required />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Microservicio</label>
                  <input type="text" name="microservice" value={formData.microservice} onChange={handleInputChange} required />
                </div>
                
                <div className="form-group">
                  <label>Namespace</label>
                  <input type="text" name="namespace" value={formData.namespace} onChange={handleInputChange} required />
                </div>
              </div>

              <div className="form-group">
                <label>Repositorio</label>
                <input type="url" name="repositoryLink" value={formData.repositoryLink} onChange={handleInputChange} required />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Pull Request ID</label>
                  <input type="text" name="pullRequestId" value={formData.pullRequestId} onChange={handleInputChange} required />
                </div>
                
                <div className="form-group">
                  <label>Analista</label>
                  <input type="text" name="analystName" value={formData.analystName} onChange={handleInputChange} required />
                </div>
              </div>

              <div className="form-group">
                <label>Estado</label>
                <select name="reviewStatus" value={formData.reviewStatus} onChange={handleInputChange} required>
                  <option value="Pendiente">Pendiente</option>
                  <option value="En curso">En curso</option>
                  <option value="Finalizado">Finalizado</option>
                  <option value="Cancelado">Cancelado</option>
                </select>
              </div>

              <div className="form-group">
                <label>Cambio (opcional)</label>
                <textarea name="change" value={formData.change} onChange={handleInputChange} rows={3} />
              </div>

              <div className="form-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowForm(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn-primary">
                  Crear WO
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;