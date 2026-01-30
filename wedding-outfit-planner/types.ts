export interface User {
  id: string;
  name: string;
  password?: string; // Keep password optional as we don't want to expose it everywhere
  profilePic: string;
  isAdmin: boolean;
}

export interface Outfit {
  id: string;
  url: string;
  uploadedBy: string; // userId
}

export interface WeddingEvent {
  id: string;
  name: string;
  brideOutfits: Outfit[];
  groomOutfits: Outfit[];
}

export enum TaskStatus {
  PENDING = 'PENDING',
  COMPLETED = 'COMPLETED',
}

export interface Task {
  id: string;
  title: string;
  assignedBy: string; // userId
  assignedTo: string; // userId
  status: TaskStatus;
  completionImages: string[];
  createdAt: number;
}

export interface ChatMessage {
    id: string;
    senderId: string;
    text?: string;
    image?: string;
    timestamp: number;
}