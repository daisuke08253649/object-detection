export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
}

export interface UploadResponse {
  url: string;
  name: string;
}

export interface AnalysisResponse {
  success: boolean;
  processed_url: string;
  prediction_id: string;
  analysis_result: unknown;
}
