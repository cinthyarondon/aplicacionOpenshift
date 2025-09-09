import React, { useState, useEffect } from 'react';
import './App.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:3001';

function App() {
  const [wos, setWos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [selectedWO, setSelectedWO] = useState(null);
  const [editing, setEditing] = useState(false);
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
  const [editData, setEditData] = useState({
    reviewStatus: '',
    change: ''
  });
  const [newComment, setNewComment] = useState({
    text: '',
    author: ''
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

  const handleSubmit = async (e) => {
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

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleWOClick = (wo) => {
    setSelectedWO(wo);
    setEditData({
      reviewStatus: wo.reviewStatus,
      change: wo.change || ''
    });
    setEditing(false);
  };

  const handleUpdate = async () => {
    if (!selectedWO) return;
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/wo/${selectedWO.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editData),
      });
      
      if (response.ok) {
        const updatedWO = await response.json();
        setWos(prev => prev.map(wo => wo.id === updatedWO.id ? updatedWO : wo));
        setSelectedWO(updatedWO);
        setEditing(false);
      } else {
        setError('Error al actualizar la Work Order');
      }
    } catch (err) {
      console.error('Error updating WO:', err);
      setError('Error al actualizar la Work Order');
    }
  };

  const handleDelete = async () => {
    if (!selectedWO) return;
    
    if (window.confirm('¿Estás seguro de que deseas eliminar esta Work Order? Esta acción no se puede deshacer.')) {
      try {
        const response = await fetch(`${API_BASE_URL}/api/wo/${selectedWO.id}`, {
          method: 'DELETE',
        });
        
        if (response.ok) {
          setWos(prev => prev.filter(wo => wo.id !== selectedWO.id));
          setSelectedWO(null);
        } else {
          setError('Error al eliminar la Work Order');
        }
      } catch (err) {
        console.error('Error deleting WO:', err);
        setError('Error al eliminar la Work Order');
      }
    }
  };

  const handleAddComment = async () => {
    if (!selectedWO || !newComment.text.trim() || !newComment.author.trim()) return;
    
    try {
      const response = await fetch(`${API_BASE_URL}/api/wo/${selectedWO.id}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newComment),
      });
      
      if (response.ok) {
        const updatedWO = await response.json();
        setWos(prev => prev.map(wo => wo.id === updatedWO.id ? updatedWO : wo));
        setSelectedWO(updatedWO);
        setNewComment({ text: '', author: '' });
      } else {
        setError('Error al agregar comentario');
      }
    } catch (err) {
      console.error('Error adding comment:', err);
      setError('Error al agregar comentario');
    }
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
              <div 
                key={wo.id} 
                className={`wo-card ${selectedWO?.id === wo.id ? 'selected' : ''}`}
                onClick={() => handleWOClick(wo)}
                style={{ cursor: 'pointer' }}
              >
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

      {/* WO Details Modal */}
      {selectedWO && (
        <div className="modal-overlay">
          <div className="modal-content large">
            <div className="modal-header">
              <h3>Detalles de WO: {selectedWO.wo}</h3>
              <button className="close-btn" onClick={() => setSelectedWO(null)}>×</button>
            </div>
            
            <div className="wo-details-modal">
              <div className="detail-actions">
                <button 
                  className="btn-secondary" 
                  onClick={() => setEditing(!editing)}
                >
                  {editing ? 'Cancelar' : 'Editar'}
                </button>
                <button 
                  className="btn btn-danger" 
                  onClick={handleDelete}
                >
                  Eliminar
                </button>
              </div>

              <div className="detail-grid">
                <div className="detail-item">
                  <strong>Cluster:</strong> {selectedWO.cluster}
                </div>
                <div className="detail-item">
                  <strong>Microservicio:</strong> {selectedWO.microservice}
                </div>
                <div className="detail-item">
                  <strong>Namespace:</strong> {selectedWO.namespace}
                </div>
                <div className="detail-item">
                  <strong>Repositorio:</strong> 
                  <a href={selectedWO.repositoryLink} target="_blank" rel="noopener noreferrer">
                    {selectedWO.repositoryLink}
                  </a>
                </div>
                <div className="detail-item">
                  <strong>Pull Request ID:</strong> {selectedWO.pullRequestId}
                </div>
                <div className="detail-item">
                  <strong>Analista:</strong> {selectedWO.analystName}
                </div>
                <div className="detail-item">
                  <strong>Estado:</strong>
                  {editing ? (
                    <select 
                      value={editData.reviewStatus} 
                      onChange={(e) => setEditData(prev => ({ ...prev, reviewStatus: e.target.value }))}
                    >
                      <option value="Pendiente">Pendiente</option>
                      <option value="En curso">En curso</option>
                      <option value="Finalizado">Finalizado</option>
                      <option value="Cancelado">Cancelado</option>
                    </select>
                  ) : (
                    <span className={`status-badge status-${selectedWO.reviewStatus.toLowerCase().replace(' ', '-')}`}>
                      {selectedWO.reviewStatus}
                    </span>
                  )}
                </div>
                <div className="detail-item full-width">
                  <strong>Cambio:</strong>
                  {editing ? (
                    <textarea
                      value={editData.change}
                      onChange={(e) => setEditData(prev => ({ ...prev, change: e.target.value }))}
                      rows={3}
                      placeholder="Descripción del cambio realizado..."
                    />
                  ) : (
                    <div>{selectedWO.change || 'Sin cambios especificados'}</div>
                  )}
                </div>
              </div>

              {editing && (
                <div className="edit-actions">
                  <button className="btn-primary" onClick={handleUpdate}>
                    Actualizar
                  </button>
                </div>
              )}

              <div className="comments-section">
                <h4>Comentarios ({selectedWO.comments.length})</h4>
                
                <div className="add-comment">
                  <input
                    type="text"
                    placeholder="Tu nombre"
                    value={newComment.author}
                    onChange={(e) => setNewComment(prev => ({ ...prev, author: e.target.value }))}
                  />
                  <textarea
                    placeholder="Agregar comentario..."
                    value={newComment.text}
                    onChange={(e) => setNewComment(prev => ({ ...prev, text: e.target.value }))}
                    rows={3}
                  />
                  <button className="btn-primary" onClick={handleAddComment}>
                    Agregar Comentario
                  </button>
                </div>

                <div className="comments-list">
                  {selectedWO.comments.map((comment, index) => (
                    <div key={index} className="comment">
                      <div className="comment-header">
                        <strong>{comment.author}</strong>
                        <small>{new Date(comment.createdAt).toLocaleString()}</small>
                      </div>
                      <p>{comment.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create WO Form Modal */}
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