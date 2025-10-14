import React, { useState, useEffect, useMemo } from 'react';
import './App.css';
import UserInfo from './components/UserInfo';
import ErrorAlert from './components/ErrorAlert';
import { WOApi } from './services/api';
import { useAuth } from './hooks/useAuth';
import api from './services/api';

interface WO {
  id: number;
  cluster: string;
  wo: string;
  microservice: string;
  namespace: string;
  technology?: string;
  repositoryLink: string;
  pullRequestId: string;
  analystName: string;
  reviewStatus: string;
  change?: string;
  requirement: string;
  release?: string;
  comments: Comment[];
  createdAt: string;
  exceptions?: {
    description: string;
    commitmentDate: string;
    approvedBy: string;
    createdAt?: string;
    approvalDate?: string;
  };
}

interface Comment {
  id: number;
  text: string;
  author: string;
  createdAt: string;
}

interface Status {
  name: string;
  color: string;
  backgroundColor: string;
}

interface Analyst {
  name: string;
}

interface Technology {
  name: string;
}

interface Approver {
  id: number;
  name: string;
  active: boolean;
}

// Configuración de API URL usando variable de entorno
const getAPIUrl = (): string => {
  const baseUrl = process.env.REACT_APP_API_URL || 'http://localhost:3001';
  return `${baseUrl}/api`;
};

const API_BASE_URL = getAPIUrl();

function App() {
  const { canEditWO, canDeleteWO, isAdmin } = useAuth();
  const [allWOs, setAllWOs] = useState<WO[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  // Filtros
  const [searchInput, setSearchInput] = useState('');
  const [clusterFilter, setClusterFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [analystFilter, setAnalystFilter] = useState('');
  
  // Paginación
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  
  // Modal estados
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedWO, setSelectedWO] = useState<WO | null>(null);
  const [modalError, setModalError] = useState<string | null>(null);
  
  // Datos para selects
  const [availableStatuses, setAvailableStatuses] = useState<Status[]>([]);
  const [availableAnalysts, setAvailableAnalysts] = useState<Analyst[]>([]);
  const [availableTechnologies, setAvailableTechnologies] = useState<Technology[]>([]);
  const [availableApprovers, setAvailableApprovers] = useState<Approver[]>([]);
  
  // Form data
  const [formData, setFormData] = useState({
    woId: '',
    cluster: '',
    wo: '',
    microservice: '',
    namespace: '',
    technology: '',
    repositoryLink: '',
    pullRequestId: '',
    analystName: '',
    reviewStatus: '',
    change: '',
    requirement: '',
    release: '',
    exceptionDescription: '',
    exceptionCommitmentDate: '',
    exceptionApprovedBy: ''
  });

  // Comentarios
  const [commentText, setCommentText] = useState('');
  const [commentError, setCommentError] = useState<string | null>(null);
  
  // Edición de comentarios
  const [editingCommentId, setEditingCommentId] = useState<number | null>(null);
  const [editingCommentText, setEditingCommentText] = useState('');

  // Filtrar WOs
  const filteredWOs = useMemo(() => {
    return allWOs.filter(wo => {
      const matchesSearch = !searchInput || 
        wo.wo.toLowerCase().includes(searchInput.toLowerCase()) ||
        wo.microservice.toLowerCase().includes(searchInput.toLowerCase()) ||
        wo.namespace.toLowerCase().includes(searchInput.toLowerCase()) ||
        wo.analystName.toLowerCase().includes(searchInput.toLowerCase()) ||
        wo.pullRequestId.toLowerCase().includes(searchInput.toLowerCase());
      
      const matchesCluster = !clusterFilter || wo.cluster === clusterFilter;
      const matchesStatus = !statusFilter || wo.reviewStatus === statusFilter;
      const matchesAnalyst = !analystFilter || wo.analystName === analystFilter;
      
      return matchesSearch && matchesCluster && matchesStatus && matchesAnalyst;
    });
  }, [allWOs, searchInput, clusterFilter, statusFilter, analystFilter]);

  // Paginación
  const totalPages = Math.ceil(filteredWOs.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedWOs = filteredWOs.slice(startIndex, endIndex);

  // Estadísticas
  const stats = useMemo(() => {
    return allWOs.reduce((acc: Record<string, number>, wo) => {
      acc[wo.reviewStatus] = (acc[wo.reviewStatus] || 0) + 1;
      return acc;
    }, {});
  }, [allWOs]);

  // Cargar datos iniciales
  useEffect(() => {
    loadStatuses();
    loadAnalysts();
    loadTechnologies();
    loadApprovers();
    loadWOs();
  }, []);

  // Reset página cuando cambian filtros
  useEffect(() => {
    setCurrentPage(1);
  }, [searchInput, clusterFilter, statusFilter, analystFilter]);

  const loadStatuses = async () => {
    try {
      console.log('🔄 Loading statuses using api interceptor...');
      const response = await api.get('/status');
      setAvailableStatuses(response.data);
    } catch (error) {
      console.error('❌ Error loading statuses:', error);
      setAvailableStatuses([
        { name: 'Pendiente', color: '#856404', backgroundColor: '#fff3cd' },
        { name: 'En curso', color: '#0c5460', backgroundColor: '#d1ecf1' },
        { name: 'Finalizado', color: '#155724', backgroundColor: '#d4edda' },
        { name: 'Terminado con excepciones', color: '#a94442', backgroundColor: '#fbeee6' },
        { name: 'Cancelado', color: '#721c24', backgroundColor: '#f8d7da' }
      ]);
    }
  };

  const loadAnalysts = async () => {
    try {
      console.log('🔄 Loading analysts using api interceptor...');
      const response = await api.get('/analysts');
      setAvailableAnalysts(response.data);
    } catch (error) {
      console.error('Error loading analysts:', error);
      setAvailableAnalysts([
        { name: 'Cesar Carreño' },
        { name: 'Cinthya Rondon' },
        { name: 'David Mejia' },
        { name: 'Jeferson Jimenez' },
        { name: 'Juan Manuel Diaz' },
        { name: 'Lina Ticora' },
        { name: 'Oscar Moya' },
        { name: 'Yuly Hernandez' }
      ]);
    }
  };

  const loadTechnologies = async () => {
    try {
      console.log('🔄 Loading technologies using api interceptor...');
      const response = await api.get('/technologies');
      setAvailableTechnologies(response.data);
    } catch (error) {
      console.error('Error loading technologies:', error);
      setAvailableTechnologies([
        { name: 'NestJS' },
        { name: 'NodeJS' },
        { name: 'Spring Boot' }
      ]);
    }
  };

  const loadApprovers = async () => {
    try {
      console.log('🔄 Loading approvers using WOApi...');
      const approvers = await WOApi.getApprovers();
      setAvailableApprovers(approvers);
    } catch (error) {
      console.error('Error loading approvers:', error);
      setAvailableApprovers([
        { id: 1, name: 'Javier Ardila', active: true },
        { id: 2, name: 'Jhon Faber Grisales', active: true },
        { id: 3, name: 'Carlos Triviño', active: true }
      ]);
    }
  };

  const loadWOs = async () => {
    try {
      setLoading(true);
      setError(null);
      console.log('🔄 Loading WOs using WOApi with interceptor...');
      const data = await WOApi.getWOs({ page: 1, limit: 1000 });
      console.log('✅ WOs loaded successfully:', data);
      setAllWOs(data.data || []);
    } catch (error) {
      console.error('❌ Error loading WOs:', error);
      const errorMsg = error && error.userMessage ? error.userMessage : (error instanceof Error ? error.message : 'Error desconocido');
      setError(`Error al cargar WOs: ${errorMsg}`);
    } finally {
      setLoading(false);
    }
  };

  const getStatusStyle = (statusName: string) => {
    const status = availableStatuses.find(s => s.name === statusName);
    if (status) {
      return {
        color: status.color,
        backgroundColor: status.backgroundColor
      };
    }
    return {
      color: '#495057',
      backgroundColor: '#e9ecef'
    };
  };

  const exportData = () => {
    if (filteredWOs.length === 0) {
      alert('No hay datos para exportar');
      return;
    }

    const csv = [
      ['WO', 'Microservicio', 'Namespace', 'Cluster', 'Pull Request', 'Analista', 'Estado', 'Cambio', 'Requerimiento', 'Release', 'Comentarios', 'Fecha Creación']
    ];

    filteredWOs.forEach(wo => {
      csv.push([
        wo.wo,
        wo.microservice,
        wo.namespace,
        wo.cluster,
        wo.pullRequestId,
        wo.analystName,
        wo.reviewStatus,
        wo.change || '',
        wo.requirement || '',
        wo.release || '',
        wo.comments ? wo.comments.length.toString() : '0',
        new Date(wo.createdAt).toLocaleDateString('es-ES')
      ]);
    });

    const csvContent = csv.map(row => row.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `wo-tracker-${new Date().toISOString().split('T')[0]}.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const handleCreateWO = () => {
    setFormData({
      woId: '',
      cluster: '',
      wo: '',
      microservice: '',
      namespace: '',
      technology: '',
      repositoryLink: '',
      pullRequestId: '',
      analystName: '',
      reviewStatus: '',
      change: '',
      requirement: '',
      release: '',
      exceptionDescription: '',
      exceptionCommitmentDate: '',
      exceptionApprovedBy: ''
    });
    setModalError(null);
    setShowCreateModal(true);
  };

  const handleEditWO = (wo: WO) => {
    setFormData({
      woId: wo.id.toString(),
      cluster: wo.cluster,
      wo: wo.wo,
      microservice: wo.microservice,
      namespace: wo.namespace,
      technology: wo.technology || '',
      repositoryLink: wo.repositoryLink,
      pullRequestId: wo.pullRequestId,
      analystName: wo.analystName,
      reviewStatus: wo.reviewStatus,
      change: wo.change || '',
      requirement: wo.requirement || '',
      release: wo.release || '',
      exceptionDescription: wo.exceptions?.description || '',
      exceptionCommitmentDate: wo.exceptions?.commitmentDate ? 
        new Date(wo.exceptions.commitmentDate).toISOString().split('T')[0] : '',
      exceptionApprovedBy: wo.exceptions?.approvedBy || ''
    });
    setModalError(null);
    setShowCreateModal(true);
  };

  const handleDeleteWO = async (id: number) => {
    const wo = allWOs.find(w => w.id === id);
    if (!wo) return;

    if (!window.confirm(`¿Estás seguro de eliminar ${wo.wo}?`)) return;

    try {
      console.log('🗑️ Deleting WO using WOApi with interceptor...');
      await WOApi.deleteWO(id.toString());
      console.log('✅ WO deleted successfully');
      await loadWOs();
    } catch (error) {
      console.error('❌ Error deleting WO:', error);
      const errorMsg = error && error.userMessage ? error.userMessage : (error instanceof Error ? error.message : 'Error desconocido');
      setError(`Error al eliminar WO: ${errorMsg}`);
    }
  };

  const saveWO = async () => {
    try {
      const isEdit = !!formData.woId;
      const status = formData.reviewStatus;

      // Validación para excepciones
      if (status === 'Terminado con excepciones') {
        if (!formData.exceptionDescription || !formData.exceptionCommitmentDate || !formData.exceptionApprovedBy) {
          setModalError('Para el estado "Terminado con excepciones" debe completar todos los campos de excepciones');
          return;
        }

        const today = new Date();
        today.setHours(0, 0, 0, 0);
        const selectedDate = new Date(formData.exceptionCommitmentDate);
        
        if (selectedDate < today) {
          setModalError('La fecha de compromiso no puede ser anterior a hoy');
          return;
        }
      }

      // Validar URL
      const urlPattern = /^https?:\/\/(www\.)?[-a-zA-Z0-9@:%._\+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b([-a-zA-Z0-9()@:%_\+.~#?&//=]*)$/;
      if (!urlPattern.test(formData.repositoryLink)) {
        setModalError('Por favor ingrese una URL válida para el repositorio (debe comenzar con http:// o https://)');
        return;
      }

      const data = {
        cluster: formData.cluster,
        wo: formData.wo,
        microservice: formData.microservice,
        namespace: formData.namespace,
        technology: formData.technology,
        repositoryLink: formData.repositoryLink,
        pullRequestId: formData.pullRequestId,
        analystName: formData.analystName,
        reviewStatus: status === 'Terminado con excepciones' ? 'En curso' : status,
        change: formData.change,
        requirement: formData.requirement,
        release: formData.release
      };

      let finalWoId = formData.woId;
      
      if (isEdit) {
        console.log('📝 Updating WO using WOApi with interceptor...');
        await WOApi.updateWO(formData.woId.toString(), data);
        console.log('✅ WO updated successfully');
      } else {
        console.log('➕ Creating WO using WOApi with interceptor...');
        const createdWo = await WOApi.createWO(data);
        console.log('✅ WO created successfully');
        finalWoId = createdWo.id;
      }

      // Agregar excepción si es necesario
      if (status === 'Terminado con excepciones') {
        const exceptionData = {
          description: formData.exceptionDescription,
          commitmentDate: formData.exceptionCommitmentDate,
          approvedBy: formData.exceptionApprovedBy
        };

        console.log('⚠️ Adding exception using api interceptor...');
        await api.post(`/wo/${finalWoId}/exception`, exceptionData);
        console.log('✅ Exception added successfully');
      }

      setShowCreateModal(false);
      await loadWOs();
    } catch (error) {
      const errorMsg = error && error.userMessage ? error.userMessage : (error instanceof Error ? error.message : 'Error desconocido');
      setModalError(`Error al guardar WO: ${errorMsg}`);
    }
  };

  const showWODetails = (wo: WO) => {
    setSelectedWO(wo);
    setCommentText('');
    setCommentError(null);
    setEditingCommentId(null);
    setEditingCommentText('');
    setShowDetailsModal(true);
  };

  const addComment = async () => {
    if (!commentText.trim()) {
      setCommentError('Por favor escribe un comentario');
      return;
    }

    if (!selectedWO) {
      setCommentError('Error: No se encontró la WO seleccionada');
      return;
    }

    try {
      console.log('💬 Adding comment using WOApi with interceptor...');
      const updatedWO = await WOApi.addComment(selectedWO.id.toString(), { 
        text: commentText, 
        author: 'Usuario' 
      });
      console.log('✅ Comment added successfully');
      
      // Actualizar WO en arrays locales
      const index = allWOs.findIndex(w => w.id === updatedWO.id);
      if (index !== -1) {
        const newAllWOs = [...allWOs];
        newAllWOs[index] = updatedWO;
        setAllWOs(newAllWOs);
      }
      
      setSelectedWO(updatedWO);
      setCommentText('');
      setCommentError(null);

    } catch (error) {
      const errorMsg = error && error.userMessage ? error.userMessage : (error instanceof Error ? error.message : 'Error desconocido');
      setCommentError(`Error al agregar comentario: ${errorMsg}`);
    }
  };

  const startEditComment = (commentId: number, currentText: string) => {
    setEditingCommentId(commentId);
    setEditingCommentText(currentText);
  };

  const cancelEditComment = () => {
    setEditingCommentId(null);
    setEditingCommentText('');
  };

  const saveEditComment = async (commentId: number) => {
    if (!editingCommentText.trim()) {
      alert('Por favor escribe un comentario');
      return;
    }

    if (!selectedWO) {
      alert('Error: No se encontró la WO seleccionada');
      return;
    }

    try {
      console.log('✏️ Editing comment using WOApi...');
      const updatedWO = await WOApi.editComment(selectedWO.id.toString(), commentId, editingCommentText);
      console.log('✅ Comment edited successfully');
      
      // Actualizar WO en arrays locales
      const index = allWOs.findIndex(w => w.id === updatedWO.id);
      if (index !== -1) {
        const newAllWOs = [...allWOs];
        newAllWOs[index] = updatedWO;
        setAllWOs(newAllWOs);
      }
      
      setSelectedWO(updatedWO);
      setEditingCommentId(null);
      setEditingCommentText('');

    } catch (error) {
      const errorMsg = error && error.userMessage ? error.userMessage : (error instanceof Error ? error.message : 'Error desconocido');
      alert(`Error al editar comentario: ${errorMsg}`);
    }
  };

  const changePage = (page: number) => {
    if (page < 1 || page > totalPages) return;
    setCurrentPage(page);
  };

  const renderStats = () => {
    return availableStatuses.map(status => {
      const count = stats[status.name] || 0;
      return (
        <div key={status.name} className="stat-card">
          <div className="stat-number" style={{ color: status.color }}>{count}</div>
          <div className="stat-label">{status.name}</div>
        </div>
      );
    });
  };

  const renderTable = () => {
    const startIdx = (currentPage - 1) * pageSize + 1;
    const endIdx = Math.min(startIdx + pageSize - 1, filteredWOs.length);

    return (
      <div className="table-container" style={{ display: filteredWOs.length === 0 ? 'none' : 'block' }}>
        <div className="table-header">
          <div className="results-info">
            Mostrando {startIdx} - {endIdx} de {filteredWOs.length} resultados
          </div>
          <div className="page-size">
            <label>Mostrar:</label>
            <select value={pageSize} onChange={(e) => setPageSize(Number(e.target.value))}>
              <option value="5">5</option>
              <option value="10">10</option>
              <option value="25">25</option>
              <option value="50">50</option>
            </select>
            <span>por página</span>
          </div>
        </div>
        <div className="table-wrapper">
          <table className="table">
            <thead>
              <tr>
                <th>WO</th>
                <th>REQUERIMIENTO</th>
                <th>MICROSERVICIO</th>
                <th>NAMESPACE</th>
                <th>CLUSTER</th>
                <th>PULL REQUEST</th>
                <th>ESTADO</th>
                <th>ANALISTA</th>
                <th>ACCIONES</th>
              </tr>
            </thead>
            <tbody>
              {paginatedWOs.map(wo => {
                const statusStyle = getStatusStyle(wo.reviewStatus);
                return (
                  <tr key={wo.id} onClick={() => showWODetails(wo)} style={{ cursor: 'pointer' }} title="Click para ver detalles">
                    <td><strong>{wo.wo}</strong></td>
                    <td>{wo.requirement || '-'}</td>
                    <td>{wo.microservice}</td>
                    <td>{wo.namespace}</td>
                    <td>{wo.cluster}</td>
                    <td><a href={wo.repositoryLink} target="_blank" rel="noopener noreferrer">{wo.pullRequestId}</a></td>
                    <td>
                      <span className="status-badge" style={{ color: statusStyle.color, backgroundColor: statusStyle.backgroundColor }}>
                        {wo.reviewStatus}
                      </span>
                    </td>
                    <td>{wo.analystName}</td>
                    <td>
                      <div className="actions">
                        {canEditWO(wo.reviewStatus) && (
                          <button className="btn btn-sm btn-warning" onClick={(e) => { e.stopPropagation(); handleEditWO(wo); }} title="Editar">✏️</button>
                        )}
                        {canDeleteWO(wo.reviewStatus) && (
                          <button className="btn btn-sm btn-danger" onClick={(e) => { e.stopPropagation(); handleDeleteWO(wo.id); }} title="Eliminar">🗑️</button>
                        )}
                        {isAdmin && wo.reviewStatus === "Finalizado" && (
                          <span className="badge badge-admin ms-2" title="Admin: Puede editar WO finalizada">👑</span>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const renderMobileCards = () => {
    return (
      <div className="mobile-cards">
        {paginatedWOs.map(wo => {
          const statusStyle = getStatusStyle(wo.reviewStatus);
          return (
            <div key={wo.id} className="wo-card" onClick={() => showWODetails(wo)} style={{ cursor: 'pointer' }} title="Click para ver detalles">
              <div className="card-header">
                <div className="card-title">{wo.wo}</div>
                <span className="status-badge" style={{ color: statusStyle.color, backgroundColor: statusStyle.backgroundColor }}>
                  {wo.reviewStatus}
                </span>
              </div>
              <div className="card-row">
                <span className="card-label">Requerimiento:</span>
                <span>{wo.requirement || '-'}</span>
              </div>
              <div className="card-row">
                <span className="card-label">Microservicio:</span>
                <span>{wo.microservice}</span>
              </div>
              <div className="card-row">
                <span className="card-label">Namespace:</span>
                <span>{wo.namespace}</span>
              </div>
              <div className="card-row">
                <span className="card-label">Cluster:</span>
                <span>{wo.cluster}</span>
              </div>
              <div className="card-row">
                <span className="card-label">Estado:</span>
                <span className="status-badge" style={{ color: statusStyle.color, backgroundColor: statusStyle.backgroundColor }}>
                  {wo.reviewStatus}
                </span>
              </div>
              <div className="card-row">
                <span className="card-label">Analista:</span>
                <span>{wo.analystName}</span>
              </div>
              <div className="card-actions">
                <button className="btn btn-sm btn-warning" onClick={(e) => { e.stopPropagation(); handleEditWO(wo); }}>Editar</button>
                <button className="btn btn-sm btn-danger" onClick={(e) => { e.stopPropagation(); handleDeleteWO(wo.id); }}>Eliminar</button>
                <a href={wo.repositoryLink} target="_blank" rel="noopener noreferrer" className="btn btn-sm btn-secondary" onClick={(e) => e.stopPropagation()}>Ver Repo</a>
              </div>
            </div>
          );
        })}
      </div>
    );
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const startIdx = (currentPage - 1) * pageSize + 1;
    const endIdx = Math.min(startIdx + pageSize - 1, filteredWOs.length);

    let controls = [];
    
    // Botón anterior
    controls.push(
      <button
        key="prev"
        className="page-btn"
        onClick={() => changePage(currentPage - 1)}
        disabled={currentPage === 1}
      >
        ‹ Anterior
      </button>
    );
    
    const startPage = Math.max(1, currentPage - 2);
    const endPage = Math.min(totalPages, currentPage + 2);
    
    if (startPage > 1) {
      controls.push(
        <button key="1" className="page-btn" onClick={() => changePage(1)}>1</button>
      );
      if (startPage > 2) {
        controls.push(<span key="dots1" className="page-btn" style={{ cursor: 'default' }}>...</span>);
      }
    }
    
    for (let i = startPage; i <= endPage; i++) {
      controls.push(
        <button
          key={i}
          className={`page-btn ${i === currentPage ? 'active' : ''}`}
          onClick={() => changePage(i)}
        >
          {i}
        </button>
      );
    }
    
    if (endPage < totalPages) {
      if (endPage < totalPages - 1) {
        controls.push(<span key="dots2" className="page-btn" style={{ cursor: 'default' }}>...</span>);
      }
      controls.push(
        <button key={totalPages} className="page-btn" onClick={() => changePage(totalPages)}>
          {totalPages}
        </button>
      );
    }
    
    // Botón siguiente
    controls.push(
      <button
        key="next"
        className="page-btn"
        onClick={() => changePage(currentPage + 1)}
        disabled={currentPage === totalPages}
      >
        Siguiente ›
      </button>
    );

    return (
      <div className="pagination">
        <div className="pagination-info">
          Página {currentPage} de {totalPages} ({startIdx}-{endIdx} de {filteredWOs.length})
        </div>
        <div className="pagination-controls">
          {controls}
        </div>
      </div>
    );
  };

  const renderCommentsHTML = (comments: Comment[] | undefined) => {
    if (!comments || comments.length === 0) {
      return (
        <div style={{ textAlign: 'center', padding: '40px', color: '#6c757d', fontStyle: 'italic' }}>
          <svg style={{ width: '48px', height: '48px', marginBottom: '16px', opacity: 0.5 }} fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd"></path>
          </svg>
          <p>No hay comentarios aún</p>
          <p style={{ fontSize: '14px' }}>Agrega el primer comentario</p>
        </div>
      );
    }

    return comments
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .map((comment, index) => (
        <div key={comment.id || index} style={{
          background: index === 0 ? '#e8f5e8' : '#f8f9fa',
          padding: '15px',
          borderRadius: '8px',
          marginBottom: '12px',
          borderLeft: `4px solid ${index === 0 ? '#28a745' : '#6c757d'}`,
          boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              {index === 0 && <span style={{ background: '#28a745', color: 'white', padding: '2px 8px', borderRadius: '12px', fontSize: '10px', fontWeight: 'bold' }}>MÁS RECIENTE</span>}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <small style={{ color: '#6c757d' }}>
                {new Date(comment.createdAt).toLocaleDateString('es-ES', {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric',
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </small>
              <button
                onClick={() => startEditComment(comment.id, comment.text)}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#007bff',
                  cursor: 'pointer',
                  fontSize: '12px',
                  padding: '2px 6px',
                  borderRadius: '4px',
                  ':hover': { background: '#f0f0f0' }
                }}
                title="Editar comentario"
              >
                ✏️
              </button>
            </div>
          </div>
          
          {editingCommentId === comment.id ? (
            <div style={{ marginTop: '8px' }}>
              <textarea
                value={editingCommentText}
                onChange={(e) => setEditingCommentText(e.target.value)}
                style={{
                  width: '100%',
                  minHeight: '80px',
                  padding: '8px',
                  border: '1px solid #ddd',
                  borderRadius: '4px',
                  fontSize: '14px',
                  fontFamily: 'inherit',
                  resize: 'vertical'
                }}
                placeholder="Edita tu comentario..."
              />
              <div style={{ display: 'flex', gap: '8px', marginTop: '8px', justifyContent: 'flex-end' }}>
                <button
                  onClick={cancelEditComment}
                  style={{
                    padding: '6px 12px',
                    border: '1px solid #6c757d',
                    background: 'white',
                    color: '#6c757d',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}
                >
                  Cancelar
                </button>
                <button
                  onClick={() => saveEditComment(comment.id)}
                  style={{
                    padding: '6px 12px',
                    border: 'none',
                    background: '#28a745',
                    color: 'white',
                    borderRadius: '4px',
                    cursor: 'pointer',
                    fontSize: '12px'
                  }}
                >
                  Guardar
                </button>
              </div>
            </div>
          ) : (
            <div style={{ whiteSpace: 'pre-wrap', lineHeight: 1.5, color: '#495057' }}>{comment.text}</div>
          )}
        </div>
      ));
  };

  return (
    <div className="container">
      <div className="header">
        <div className="header-title">
          <h1>Control de cambios</h1>
          <UserInfo />
        </div>
        <p>Sistema de seguimiento de Work Orders</p>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={handleCreateWO}>Nueva WO</button>
          <button className="btn btn-success" onClick={exportData}>Exportar CSV</button>
          <button className="btn btn-secondary" onClick={loadWOs}>Actualizar</button>
        </div>
      </div>

      <ErrorAlert 
        error={error} 
        onClose={() => setError(null)}
      />

      <div className="filters">
        <div className="filters-row">
          <div className="filter-group">
            <label>Buscar</label>
            <input 
              type="text" 
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="WO, microservicio, analista..." 
            />
          </div>
          <div className="filter-group">
            <label>Cluster</label>
            <select value={clusterFilter} onChange={(e) => setClusterFilter(e.target.value)}>
              <option value="">Todos</option>
              <option value="ARO">ARO</option>
              <option value="On-Premise">On-Premise</option>
            </select>
          </div>
          <div className="filter-group">
            <label>Estado</label>
            <select value={statusFilter} onChange={(e) => setStatusFilter(e.target.value)}>
              <option value="">Todos</option>
              {availableStatuses.map(status => (
                <option key={status.name} value={status.name}>{status.name}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <label>Analista</label>
            <select value={analystFilter} onChange={(e) => setAnalystFilter(e.target.value)}>
              <option value="">Todos</option>
              {availableAnalysts.map(analyst => (
                <option key={analyst.name} value={analyst.name}>{analyst.name}</option>
              ))}
            </select>
          </div>
        </div>
      </div>

      <div className="stats">
        {renderStats()}
      </div>

      {error && (
        <div className="error">
          {error}
        </div>
      )}

      {loading && (
        <div className="loading">
          Cargando...
        </div>
      )}

      {!loading && filteredWOs.length === 0 && (
        <div className="empty">
          <h3>No hay Work Orders</h3>
          <p>Comienza creando una nueva Work Order</p>
          <button className="btn btn-primary" onClick={handleCreateWO}>Crear Primera WO</button>
        </div>
      )}

      {!loading && filteredWOs.length > 0 && (
        <>
          {renderTable()}
          {renderMobileCards()}
          {renderPagination()}
        </>
      )}

      {/* Modal Crear/Editar */}
      {showCreateModal && (
        <div className="modal show">
          <div className="modal-content" style={{ maxWidth: '700px' }}>
            <div className="modal-header">
              <h3>{formData.woId ? 'Editar' : 'Nueva'} Work Order</h3>
              <button className="btn btn-sm btn-secondary" onClick={() => setShowCreateModal(false)}>×</button>
            </div>
            <div className="modal-body">
              {modalError && (
                <div className="error">
                  {modalError}
                </div>
              )}
              <form onSubmit={(e) => { e.preventDefault(); saveWO(); }}>
                <div className="form-row">
                  <div className="form-group">
                    <label>WO *</label>
                    <input 
                      type="text" 
                      value={formData.wo}
                      onChange={(e) => setFormData({...formData, wo: e.target.value})}
                      placeholder="WO000000000000" 
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label>Requerimiento *</label>
                    <input 
                      type="text" 
                      value={formData.requirement}
                      onChange={(e) => setFormData({...formData, requirement: e.target.value})}
                      placeholder="Número de requerimiento" 
                      required 
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Microservicio *</label>
                    <input 
                      type="text" 
                      value={formData.microservice}
                      onChange={(e) => setFormData({...formData, microservice: e.target.value})}
                      placeholder="Nombre del microservicio" 
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label>Namespace *</label>
                    <input 
                      type="text" 
                      value={formData.namespace}
                      onChange={(e) => setFormData({...formData, namespace: e.target.value.toLowerCase()})}
                      placeholder="Namespace del proyecto (minúsculas)" 
                      required 
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Cluster *</label>
                    <select value={formData.cluster} onChange={(e) => setFormData({...formData, cluster: e.target.value})} required>
                      <option value="">Seleccionar cluster</option>
                      <option value="ARO">ARO</option>
                      <option value="On-Premise">On-Premise</option>
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Tecnología *</label>
                    <select value={formData.technology} onChange={(e) => setFormData({...formData, technology: e.target.value})} required>
                      <option value="">Seleccionar tecnología</option>
                      {availableTechnologies.map(tech => (
                        <option key={tech.name} value={tech.name}>{tech.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                
                <div className="form-group">
                  <label>Repositorio *</label>
                  <input 
                    type="url" 
                    value={formData.repositoryLink}
                    onChange={(e) => setFormData({...formData, repositoryLink: e.target.value})}
                    placeholder="https://dev.azure.com/..." 
                    required 
                  />
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Pull Request ID *</label>
                    <input 
                      type="text" 
                      value={formData.pullRequestId}
                      onChange={(e) => setFormData({...formData, pullRequestId: e.target.value})}
                      placeholder="12345" 
                      required 
                    />
                  </div>
                  <div className="form-group">
                    <label>Analista *</label>
                    <select value={formData.analystName} onChange={(e) => setFormData({...formData, analystName: e.target.value})} required>
                      <option value="">Seleccionar analista</option>
                      {availableAnalysts.map(analyst => (
                        <option key={analyst.name} value={analyst.name}>{analyst.name}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Estado *</label>
                  <select value={formData.reviewStatus} onChange={(e) => setFormData({...formData, reviewStatus: e.target.value})} required>
                    <option value="">Seleccionar estado</option>
                    {availableStatuses.map(status => (
                      <option key={status.name} value={status.name}>{status.name}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label>Cambio (Opcional)</label>
                  <input 
                    type="text" 
                    value={formData.change}
                    onChange={(e) => setFormData({...formData, change: e.target.value})}
                    placeholder="Descripción del cambio"
                  />
                </div>
                <div className="form-group">
                  <label>Release Pipeline (Opcional)</label>
                  <input 
                    type="url" 
                    value={formData.release}
                    onChange={(e) => setFormData({...formData, release: e.target.value})}
                    placeholder="https://dev.azure.com/..." 
                  />
                </div>

                {/* Sección de Excepciones */}
                {formData.reviewStatus === 'Terminado con excepciones' && (
                  <div style={{ marginTop: '25px', paddingTop: '20px', borderTop: '2px solid #ff9800' }}>
                    <div style={{ background: '#fff3cd', padding: '12px', borderRadius: '6px', marginBottom: '20px', borderLeft: '4px solid #ffc107' }}>
                      <strong>🚨 Registro de Excepciones</strong><br/>
                      <small style={{ color: '#856404' }}>Complete todos los campos para registrar las excepciones encontradas.</small>
                    </div>

                    <div className="form-group">
                      <label>Descripción de Excepciones *</label>
                      <textarea 
                        value={formData.exceptionDescription}
                        onChange={(e) => setFormData({...formData, exceptionDescription: e.target.value})}
                        rows={4}
                        placeholder="Describe detalladamente las excepciones encontradas..."
                        style={{ resize: 'vertical' }}
                        required
                      />
                    </div>

                    <div className="form-row">
                      <div className="form-group">
                        <label>Fecha de Compromiso *</label>
                        <input 
                          type="date" 
                          value={formData.exceptionCommitmentDate}
                          onChange={(e) => setFormData({...formData, exceptionCommitmentDate: e.target.value})}
                          min={new Date().toISOString().split('T')[0]}
                          required
                        />
                      </div>
                      <div className="form-group">
                        <label>Quién Aprobó las Excepciones *</label>
                        <select 
                          value={formData.exceptionApprovedBy}
                          onChange={(e) => setFormData({...formData, exceptionApprovedBy: e.target.value})}
                          required
                        >
                          <option value="">Seleccionar aprobador</option>
                          {availableApprovers.map(approver => (
                            <option key={approver.id} value={approver.name}>{approver.name}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowCreateModal(false)}>Cancelar</button>
              <button className="btn btn-primary" onClick={saveWO}>Guardar</button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Detalles */}
      {showDetailsModal && selectedWO && (
        <div className="modal show">
          <div className="modal-content" style={{ maxWidth: '800px' }}>
            <div className="modal-header">
              <h3>Work Order: {selectedWO.wo}</h3>
              <button className="btn btn-sm btn-secondary" onClick={() => setShowDetailsModal(false)}>×</button>
            </div>
            <div className="modal-body">
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
                <div>
                  <h4 style={{ marginBottom: '15px', color: '#2c3e50' }}>📋 Información General</h4>
                  <div style={{ marginBottom: '10px' }}><strong>WO:</strong> {selectedWO.wo}</div>
                  <div style={{ marginBottom: '10px' }}><strong>Requerimiento:</strong> {selectedWO.requirement}</div>
                  <div style={{ marginBottom: '10px' }}><strong>Microservicio:</strong> {selectedWO.microservice}</div>
                  <div style={{ marginBottom: '10px' }}><strong>Namespace:</strong> {selectedWO.namespace}</div>
                  <div style={{ marginBottom: '10px' }}><strong>Tecnología:</strong> {selectedWO.technology || 'No especificada'}</div>
                  <div style={{ marginBottom: '10px' }}><strong>Cluster:</strong> {selectedWO.cluster}</div>
                  <div style={{ marginBottom: '10px' }}><strong>Analista:</strong> {selectedWO.analystName}</div>
                </div>
                <div>
                  <h4 style={{ marginBottom: '15px', color: '#2c3e50' }}>📊 Estado y Enlaces</h4>
                  <div style={{ marginBottom: '10px' }}>
                    <strong>Estado:</strong> 
                    <span className="status-badge" style={{ 
                      color: getStatusStyle(selectedWO.reviewStatus).color, 
                      backgroundColor: getStatusStyle(selectedWO.reviewStatus).backgroundColor, 
                      marginLeft: '8px' 
                    }}>
                      {selectedWO.reviewStatus}
                    </span>
                  </div>
                  <div style={{ marginBottom: '10px' }}><strong>Pull Request:</strong> {selectedWO.pullRequestId}</div>
                  <div style={{ marginBottom: '10px' }}>
                    <strong>Repositorio:</strong><br/>
                    <a href={selectedWO.repositoryLink} target="_blank" rel="noopener noreferrer" style={{ color: '#007bff', wordBreak: 'break-all' }}>{selectedWO.repositoryLink}</a>
                  </div>
                  {selectedWO.release && (
                    <div style={{ marginBottom: '10px' }}>
                      <strong>Release Pipeline:</strong><br/>
                      <a href={selectedWO.release} target="_blank" rel="noopener noreferrer" style={{ color: '#007bff', wordBreak: 'break-all' }}>{selectedWO.release}</a>
                    </div>
                  )}
                  {selectedWO.change && (
                    <div style={{ marginBottom: '10px' }}>
                      <strong>Cambio:</strong> {selectedWO.change}
                    </div>
                  )}
                  <div style={{ marginBottom: '10px' }}>
                    <strong>Fecha de Creación:</strong> {new Date(selectedWO.createdAt).toLocaleDateString('es-ES', {
                      year: 'numeric',
                      month: 'long', 
                      day: 'numeric',
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </div>
                </div>
              </div>
              

              {selectedWO.exceptions && (
                <div style={{ marginBottom: '20px' }}>
                  <h4 style={{ marginBottom: '15px', color: '#2c3e50' }}>🚨 Excepciones Registradas</h4>
                  <div style={{ background: '#fff8e1', padding: '20px', borderRadius: '8px', borderLeft: '4px solid #ff9800', border: '1px solid #ffe0b2' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px', marginBottom: '15px' }}>
                      <div><strong>📅 Fecha de Compromiso:</strong><br/>{new Date(selectedWO.exceptions.commitmentDate).toLocaleDateString('es-ES')}</div>
                      <div><strong>✅ Aprobado por:</strong><br/>{selectedWO.exceptions.approvedBy}</div>
                      <div><strong>📝 Registrado:</strong><br/>{new Date(selectedWO.exceptions.createdAt || selectedWO.exceptions.approvalDate || '').toLocaleDateString('es-ES')}</div>
                    </div>
                    <div style={{ marginTop: '15px' }}>
                      <strong style={{ color: '#e65100' }}>📋 Descripción de Excepciones:</strong>
                      <div style={{ background: 'white', padding: '12px', borderRadius: '4px', marginTop: '8px', whiteSpace: 'pre-wrap', border: '1px solid #ffcc02' }}>
                        {selectedWO.exceptions.description}
                      </div>
                    </div>
                  </div>
                </div>
              )}
              
              <div>
                <h4 style={{ marginBottom: '15px', color: '#2c3e50' }}>
                  💬 Historial de Comentarios ({selectedWO.comments ? selectedWO.comments.length : 0})
                </h4>
                <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                  {renderCommentsHTML(selectedWO.comments)}
                </div>
              </div>
              
              {/* Formulario para nuevo comentario */}
              <div style={{ marginTop: '30px', paddingTop: '20px', borderTop: '2px solid #e9ecef' }}>
                <h4 style={{ marginBottom: '15px', color: '#2c3e50' }}>
                  <svg style={{ width: '20px', height: '20px', marginRight: '8px', verticalAlign: 'middle' }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.841 8.841 0 01-4.083-.98L2 17l1.338-3.123C2.493 12.767 2 11.434 2 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM7 9H5v2h2V9zm8 0h-2v2h2V9zM9 9h2v2H9V9z" clipRule="evenodd"></path>
                  </svg>
                  Agregar Comentario
                </h4>
                {commentError && (
                  <div className="error">
                    {commentError}
                  </div>
                )}
                <form onSubmit={(e) => { e.preventDefault(); addComment(); }} style={{ display: 'grid', gap: '15px' }}>
                  <div className="form-group" style={{ marginBottom: 0 }}>
                    <label style={{ display: 'block', marginBottom: '5px', fontWeight: 500 }}>Comentario *</label>
                    <textarea 
                      value={commentText}
                      onChange={(e) => setCommentText(e.target.value)}
                      rows={4} 
                      placeholder="Escribe tu comentario aquí..." 
                      required
                      style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '4px', resize: 'vertical', minHeight: '100px' }}
                    />
                  </div>
                  <div style={{ display: 'flex', gap: '10px', justifyContent: 'flex-end' }}>
                    <button type="button" className="btn btn-secondary" onClick={() => { setCommentText(''); setCommentError(null); }}>Limpiar</button>
                    <button type="submit" className="btn btn-success">
                      <svg style={{ width: '16px', height: '16px', marginRight: '6px' }} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-11a1 1 0 10-2 0v2H7a1 1 0 100 2h2v2a1 1 0 102 0v-2h2a1 1 0 100-2h-2V7z" clipRule="evenodd"></path>
                      </svg>
                      Agregar Comentario
                    </button>
                  </div>
                </form>
              </div>
            </div>
            <div className="modal-footer">
              <button className="btn btn-secondary" onClick={() => setShowDetailsModal(false)}>Cerrar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;