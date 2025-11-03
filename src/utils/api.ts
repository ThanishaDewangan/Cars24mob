import { Platform } from 'react-native';
import { Customer } from '../types/customer';

const baseURL =
  Platform.OS === 'android'
    ? 'http://10.0.2.2:3001'
    : 'http://localhost:3001';

function buildQuery(params: Record<string, string>) {
  const url = new URL(baseURL + '/customers');
  Object.entries(params).forEach(([k, v]) => {
    if (v && v.trim().length > 0) {
      if (k === 'firstName' || k === 'lastName') {
        url.searchParams.append(`${k}_like`, v.trim());
      } else {
        url.searchParams.append(k, v.trim());
      }
    }
  });
  return url.toString();
}

export async function searchCustomers(params: Record<string, string>): Promise<Customer[]> {
  const url = buildQuery(params);
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error('Failed to fetch customers');
  }
  const data = (await res.json()) as Customer[];
  return data;
}


