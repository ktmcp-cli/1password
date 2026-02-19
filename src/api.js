import axios from 'axios';
import { getConfig } from './config.js';

const DEFAULT_BASE_URL = 'https://connect.1password.com';

function getClient() {
  const token = getConfig('token');
  const baseURL = getConfig('baseUrl') || DEFAULT_BASE_URL;

  if (!token) {
    throw new Error('API token not configured. Run: 1password config set --token YOUR_TOKEN');
  }

  return axios.create({
    baseURL,
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json',
      'Accept': 'application/json'
    }
  });
}

function handleApiError(error) {
  if (error.response) {
    const status = error.response.status;
    const data = error.response.data;
    if (status === 401) throw new Error('Authentication failed. Check your Connect token.');
    if (status === 403) throw new Error('Access forbidden. Check your API permissions.');
    if (status === 404) throw new Error('Resource not found.');
    if (status === 429) throw new Error('Rate limit exceeded. Please wait before retrying.');
    const message = data?.message || data?.detail || JSON.stringify(data);
    throw new Error(`API Error (${status}): ${message}`);
  } else if (error.request) {
    throw new Error('No response from 1Password Connect API. Check your server URL and connection.');
  } else {
    throw error;
  }
}

// ============================================================
// VAULTS
// ============================================================

export async function listVaults() {
  try {
    const client = getClient();
    const response = await client.get('/v1/vaults');
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}

export async function getVault(vaultId) {
  try {
    const client = getClient();
    const response = await client.get(`/v1/vaults/${vaultId}`);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}

// ============================================================
// ITEMS
// ============================================================

export async function listItems(vaultId, { filter } = {}) {
  try {
    const client = getClient();
    const params = {};
    if (filter) params.filter = filter;
    const response = await client.get(`/v1/vaults/${vaultId}/items`, { params });
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}

export async function getItem(vaultId, itemId) {
  try {
    const client = getClient();
    const response = await client.get(`/v1/vaults/${vaultId}/items/${itemId}`);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}

export async function createItem(vaultId, itemData) {
  try {
    const client = getClient();
    const response = await client.post(`/v1/vaults/${vaultId}/items`, itemData);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}

export async function updateItem(vaultId, itemId, itemData) {
  try {
    const client = getClient();
    const response = await client.put(`/v1/vaults/${vaultId}/items/${itemId}`, itemData);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}

export async function deleteItem(vaultId, itemId) {
  try {
    const client = getClient();
    await client.delete(`/v1/vaults/${vaultId}/items/${itemId}`);
  } catch (error) {
    handleApiError(error);
  }
}

// ============================================================
// FILES
// ============================================================

export async function listFiles(vaultId, itemId) {
  try {
    const client = getClient();
    const response = await client.get(`/v1/vaults/${vaultId}/items/${itemId}/files`);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}

export async function getFile(vaultId, itemId, fileId) {
  try {
    const client = getClient();
    const response = await client.get(`/v1/vaults/${vaultId}/items/${itemId}/files/${fileId}`);
    return response.data;
  } catch (error) {
    handleApiError(error);
  }
}
