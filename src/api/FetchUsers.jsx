import { useState } from 'react'

const [usuarios, setUsuarios] = useState([]);
const [loading, setLoading] = useState(false);

export async function FetchUsers(parameters = "") {
    setLoading(true);
    try {
      const response = await fetch(`https://randomuser.me/api/?results=5${parameters}`);
      const data = await response.json();
      
      // A API RandomUser entrega os dados dentro da propriedade .results
      setUsuarios(data.results);
    } catch (error) {
      console.error("Erro ao carregar usuários:", error);
    } finally {
      setLoading(false);
    }
};

export const fetchFemaleUser = async () =>{
    FetchUsers('&gender=female')
}

export const fetchMaleUser = async () =>{
    FetchUsers('&gender=male')
}