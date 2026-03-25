import React, { useState, useEffect } from 'react';
import './UserGenerator.css';
import { FetchUsers, fetchMaleUser } from '../../api/FetchUsers';


export default function UserGenerator() {

  const [recruitmentCount, setRecruitmentCount] = useState(0)

  // useEffect: Faz a primeira busca assim que o componente é montado
  useEffect(() => {
    FetchUsers('results=5');
  }, []);
  

  return (
    <div className="user-container">
      <header className="user-header">
        <h2>👥 Gerador de Equipe</h2>

        <p>Total de talentos encontrados: {recruitmentCount}</p>

        <button 
          onClick={ () => 
            {
              FetchUsers('results=5')
              setRecruitmentCount(recruitmentCount + 5)
            }
          } 
          disabled={loading}
          className="refresh-button"
        >
          {loading ? 'Buscando...' : '🔄 Gerar Novos'}
        </button>

        <button 
          onClick={ () => 
            {
              fetchMaleUser
              setRecruitmentCount(recruitmentCount + 5)
            }
          } 
          disabled={loading}
          className="refresh-button"
        >
          {loading ? 'Buscando...' : '♀️ Buscar mulheres'}
        </button>

        <button 
          onClick={ () => 
            {
              fetchMaleUser
              setRecruitmentCount(recruitmentCount + 5)
            }
          } 
          disabled={loading}
          className="refresh-button"
        >
          {loading ? 'Buscando...' : '♂️ Buscar homens'}
        </button>

      </header>

      <div className="user-grid">
        {loading ? (
          <p className="loading-text">Carregando novos perfis...</p>
        ) : (
          usuarios.map((user) => (
            <div key={user.login.uuid} className="user-card">
              <img src={user.picture.medium} alt={user.name.first} />
              <div className="user-info">
                <strong>{user.name.first} {user.name.last}</strong>
                <p>{user.email}</p>
                <span>📍 {user.location.city}, {user.location.country}</span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}