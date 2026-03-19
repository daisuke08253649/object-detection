export interface Video {
  id: string;
  url: string;
  created_at: string;
}

export interface ProcessedVideo {
  id: string;
  original_video_id: string;
  processed_url: string;
  created_at: string;
}
