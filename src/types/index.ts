// Core type definitions for the Jarvis Dashboard

export interface Command {
  id: string;
  text: string;
  timestamp: Date;
  status: 'pending' | 'executing' | 'success' | 'error';
  response?: string;
}

export interface LogEntry {
  id: string;
  timestamp: Date;
  type: 'info' | 'warning' | 'error' | 'success';
  message: string;
  details?: string;
}

export interface SystemMetric {
  label: string;
  value: number;
  max: number;
  unit: string;
  color: string;
}

export interface DataPoint {
  time: number;
  value: number;
}

export interface ChartData {
  label: string;
  data: DataPoint[];
  color: string;
}

export interface ModulePosition {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
}

export type SystemStatus = 'online' | 'processing' | 'offline' | 'standby';

export interface DashboardState {
  systemName: string;
  status: SystemStatus;
  commands: Command[];
  logs: LogEntry[];
  metrics: SystemMetric[];
  isBootComplete: boolean;
}

export type Theme = 'stealth' | 'neon' | 'arc-reactor';
