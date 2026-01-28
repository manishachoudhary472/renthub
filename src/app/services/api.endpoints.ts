import { environment } from '../../environments/environment';

export const API_ENDPOINTS = {
  BASE_URL: environment.apiBaseUrl,

  // auth https://dummyjson.com/c/be5f-520d-4f7a-b02b
  LOGIN: `${environment.apiBaseUrl}/c/be5f-520d-4f7a-b02b`,
  REGISTER: `${environment.apiBaseUrl}/auth/register`,

  // posts
  POSTS: `${environment.apiBaseUrl}/auth/posts`,
  CREATE_POST: `${environment.apiBaseUrl}/posts/create`,

  // users
  LIST: `${environment.apiBaseUrl}/auth/list`
};
