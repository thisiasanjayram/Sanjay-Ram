
export interface AvatarStyle {
  id: string;
  name: string;
  description: string;
  prompt: string;
  icon: string;
}

export interface GeneratedAvatar {
  id: string;
  url: string;
  timestamp: number;
  styleId: string;
}

export enum AppStatus {
  IDLE = 'IDLE',
  UPLOADING = 'UPLOADING',
  GENERATING = 'GENERATING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR'
}
