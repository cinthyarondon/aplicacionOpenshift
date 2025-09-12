import React, { useState, useEffect } from 'react';
import './App.css';

interface WO {
  id: number;
  cluster: string;
  wo: string;
  microservice: string;
  namespace: string;
  repositoryLink: string;
  pullRequestId: string;
  analystName: string;
  reviewStatus: string;
  change?: string;
  comments: Comment[];
  createdAt: string;
}

interface Comment {
  id: number;
  text: string;
  author: string;
  createdAt: string;
}

// Configuración automática de API URL
const getAPIUrl = (): string => {
  const hostname = window.location.hostname;
  if (hostname === 'localhost' || hostname === '127.0.0.1') {
    return 'http://localhost:3001';
  } else {
    const protocol = window.location.protocol;
    const baseUrl = hostname.replace('apposs-frontend-route', 'apposs-backend-route');
    return `${protocol}//${baseUrl}`;
  }
};

const API_BASE_URL = getAPIUrl();

function App() {
  const [wos, setWOs] = useState<WO[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [editingWO, setEditingWO] = useState<WO | null>(null);
  const [selectedWO, setSelectedWO] = useState<WO | null>(null);
  const [showDetails, setShowDetails] = useState(false);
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

  useEffect(() => {
    loadWOs();
  }, []);

  const loadWOs = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`${API_BASE_URL}/api/wo`);
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      const data = await response.json();
      setWOs(data.data || []);
    } catch (err) {
      console.error('Error loading WOs:', err);
      setError('Error al cargar las Work Orders');
    } finally {
      setLoading(false);
    }
  };

  const createWO = async (data: typeof formData) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/wo`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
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

  const updateWO = async (id: number, data: Partial<WO>) => {
    try {
      const response = await fetch(`${API_BASE_URL}/api/wo/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });
      
      if (response.ok) {
        setEditingWO(null);
        loadWOs();
      } else {
        setError('Error al actualizar la Work Order');
      }
    } catch (err) {
      console.error('Error updating WO:', err);
      setError('Error al actualizar la Work Order');
    }
  };

  const deleteWO = async (id: number) => {
    if (window.confirm('¿Estás seguro de que deseas eliminar esta Work Order?')) {
      try {
        const response = await fetch(`${API_BASE_URL}/api/wo/${id}`, {
          method: 'DELETE',
        });
        
        if (response.ok) {
          loadWOs();
        } else {
          setError('Error al eliminar la Work Order');
        }
      } catch (err) {
        console.error('Error deleting WO:', err);
        setError('Error al eliminar la Work Order');
      }
    }
  };

  const exportToCSV = () => {
    const headers = ['Cluster', 'WO', 'Microservicio', 'Namespace', 'Repositorio', 'PR ID', 'Analista', 'Estado', 'Cambio', 'Fecha Creación'];
    const csvContent = [
      headers.join(','),
      ...wos.map(wo => [
        wo.cluster,
        wo.wo,
        wo.microservice,
        wo.namespace,
        wo.repositoryLink,
        wo.pullRequestId,
        wo.analystName,
        wo.reviewStatus,
        wo.change || '',
        new Date(wo.createdAt).toLocaleDateString()
      ].map(field => `"${field}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.setAttribute('hidden', '');
    a.setAttribute('href', url);
    a.setAttribute('download', `work-orders-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createWO(formData);
  };

  const handleEdit = (wo: WO) => {
    setEditingWO({...wo});
  };

  const handleSaveEdit = () => {
    if (editingWO) {
      updateWO(editingWO.id, {
        reviewStatus: editingWO.reviewStatus,
        change: editingWO.change
      });
    }
  };

  const handleCancelEdit = () => {
    setEditingWO(null);
  };

  const showWODetails = (wo: WO) => {
    setSelectedWO(wo);
    setShowDetails(true);
  };

  return (
    <div className="container">
      <div className="header">
        <h1>Control de cambios</h1>
        <div className="header-actions">
          <button className="btn btn-secondary" onClick={exportToCSV} disabled={wos.length === 0}>
            📊 Exportar CSV
          </button>
          <button className="btn btn-primary" onClick={() => setShowForm(true)}>
            + Nueva WO
          </button>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      {loading ? (
        <div className="loading">Cargando...</div>
      ) : (
        <div className="table-container">
          <table className="table">
              <thead>
                <tr>
                  <th>Cluster</th>
                  <th>WO</th>
                  <th>Microservicio</th>
                  <th>Namespace</th>
                  <th>Analista</th>
                  <th>Estado</th>
                  <th>Fecha</th>
                  <th>Acciones</th>
                </tr>
              </thead>
              <tbody>
                {wos.length === 0 ? (
                  <tr>
                    <td colSpan={8} className="empty-row">
                      No hay Work Orders registradas
                    </td>
                  </tr>
                ) : (
                  wos.map(wo => (
                    <tr key={wo.id} className="wo-row">
                      <td>{wo.cluster}</td>
                      <td>
                        <button 
                          className="link-button" 
                          onClick={() => showWODetails(wo)}
                        >
                          {wo.wo}
                        </button>
                      </td>
                      <td>{wo.microservice}</td>
                      <td>{wo.namespace}</td>
                      <td>{wo.analystName}</td>
                      <td>
                        {editingWO?.id === wo.id ? (
                          <select
                            value={editingWO.reviewStatus}
                            onChange={(e) => setEditingWO({...editingWO, reviewStatus: e.target.value})}
                            className="inline-select"
                          >
                            <option value="Pendiente">Pendiente</option>
                            <option value="En curso">En curso</option>
                            <option value="Finalizado">Finalizado</option>
                            <option value="Cancelado">Cancelado</option>
                          </select>
                        ) : (
                          <span className={`status-badge status-${wo.reviewStatus.toLowerCase().replace(' ', '-')}`}>
                            {wo.reviewStatus}
                          </span>
                        )}
                      </td>
                      <td>{new Date(wo.createdAt).toLocaleDateString()}</td>
                      <td>
                        <div className="actions">
                          {editingWO?.id === wo.id ? (
                            <>
                              <button className="btn btn-sm btn-primary" onClick={handleSaveEdit}>
                                ✓
                              </button>
                              <button className="btn btn-sm btn-secondary" onClick={handleCancelEdit}>
                                ✕
                              </button>
                            </>
                          ) : (
                            <>
                              <button className="btn btn-sm btn-secondary" onClick={() => handleEdit(wo)}>
                                ✏️
                              </button>
                              <button className="btn btn-sm btn-danger" onClick={() => deleteWO(wo.id)}>
                                🗑️
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}

      {/* Form Modal */}
      {showForm && (
        <div className="modal show" onClick={(e) => e.target === e.currentTarget && setShowForm(false)}>
          <div className="modal-content">
            <div className="modal-header">
              <h3>Nueva Work Order</h3>
              <button type="button" className="btn btn-sm btn-secondary" onClick={() => setShowForm(false)}>×</button>
            </div>
            
            <form onSubmit={handleSubmit} className="modal-body">
              <div className="form-row">
                <div className="form-group">
                  <label>Cluster</label>
                  <select 
                    value={formData.cluster} 
                    onChange={(e) => setFormData({...formData, cluster: e.target.value})}
                    required
                  >
                    <option value="OpenShift ARO">OpenShift ARO</option>
                    <option value="On-Premise">On-Premise</option>
                  </select>
                </div>
                
                <div className="form-group">
                  <label>WO</label>
                  <input 
                    type="text" 
                    value={formData.wo} 
                    onChange={(e) => setFormData({...formData, wo: e.target.value})}
                    required 
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Microservicio</label>
                  <input 
                    type="text" 
                    value={formData.microservice} 
                    onChange={(e) => setFormData({...formData, microservice: e.target.value})}
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <label>Namespace</label>
                  <input 
                    type="text" 
                    value={formData.namespace} 
                    onChange={(e) => setFormData({...formData, namespace: e.target.value})}
                    required 
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Repositorio</label>
                <input 
                  type="url" 
                  value={formData.repositoryLink} 
                  onChange={(e) => setFormData({...formData, repositoryLink: e.target.value})}
                  required 
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Pull Request ID</label>
                  <input 
                    type="text" 
                    value={formData.pullRequestId} 
                    onChange={(e) => setFormData({...formData, pullRequestId: e.target.value})}
                    required 
                  />
                </div>
                
                <div className="form-group">
                  <label>Analista</label>
                  <input 
                    type="text" 
                    value={formData.analystName} 
                    onChange={(e) => setFormData({...formData, analystName: e.target.value})}
                    required 
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Estado</label>
                <select 
                  value={formData.reviewStatus} 
                  onChange={(e) => setFormData({...formData, reviewStatus: e.target.value})}
                  required
                >
                  <option value="Pendiente">Pendiente</option>
                  <option value="En curso">En curso</option>
                  <option value="Finalizado">Finalizado</option>
                  <option value="Cancelado">Cancelado</option>
                </select>
              </div>

              <div className="form-group">
                <label>Cambio (opcional)</label>
                <textarea 
                  value={formData.change} 
                  onChange={(e) => setFormData({...formData, change: e.target.value})}
                  rows={3}
                  placeholder="Descripción del cambio realizado..."
                />
              </div>

              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowForm(false)}>
                  Cancelar
                </button>
                <button type="submit" className="btn btn-primary">
                  Crear WO
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Details Modal */}
      {showDetails && selectedWO && (
        <div className="modal show" onClick={(e) => e.target === e.currentTarget && setShowDetails(false)}>
          <div className="modal-content">
            <div className="modal-header">
              <h3>Detalles de WO: {selectedWO.wo}</h3>
              <button type="button" className="btn btn-sm btn-secondary" onClick={() => setShowDetails(false)}>×</button>
            </div>
            
            <div className="modal-body">
              <p><strong>Cluster:</strong> {selectedWO.cluster}</p>
              <p><strong>Microservicio:</strong> {selectedWO.microservice}</p>
              <p><strong>Namespace:</strong> {selectedWO.namespace}</p>
              <p><strong>Repositorio:</strong> 
                <a href={selectedWO.repositoryLink} target="_blank" rel="noopener noreferrer">
                  {selectedWO.repositoryLink}
                </a>
              </p>
              <p><strong>Pull Request ID:</strong> {selectedWO.pullRequestId}</p>
              <p><strong>Analista:</strong> {selectedWO.analystName}</p>
              <p><strong>Estado:</strong>
                <span className="status-badge">
                  {selectedWO.reviewStatus}
                </span>
              </p>
              <p><strong>Cambio:</strong> {selectedWO.change || 'Sin cambios especificados'}</p>

              <hr />
              <h4>Comentarios ({selectedWO.comments?.length || 0})</h4>
              {selectedWO.comments?.map(comment => (
                <div key={comment.id}>
                  <p><strong>{comment.author}</strong> - <small>{new Date(comment.createdAt).toLocaleString()}</small></p>
                  <p>{comment.text}</p>
                </div>
              )) || <p>Sin comentarios</p>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;