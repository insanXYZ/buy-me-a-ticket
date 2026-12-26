import { getEvent, getEventsByCategory, type Category, type Event } from "./data";
import axios from 'axios';

const SIMULATED_LATENCY_MS = 350;

function wait(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function fetchEvents(
  category: Category | "Semua" = "Semua",
  simulateError = false,
): Promise<Event[]> {
  await wait(SIMULATED_LATENCY_MS);
  if (simulateError) {
    throw new Error("Gagal memuat data event. Silakan coba lagi.");
  }
  return getEventsByCategory(category);
}

export async function fetchEvent(slug: string): Promise<Event | undefined> {
  await wait(SIMULATED_LATENCY_MS);
  return getEvent(slug);
}

export const API = axios.create({
  baseURL: "http://localhost:8000",
  withCredentials: true
})
