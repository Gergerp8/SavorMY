import { supabaseAdmin } from "./supabaseAdmin.js";

export async function getSignedUrl(bucket: string, path: string, expiresIn = 60 * 10) {
  const { data, error } = await supabaseAdmin.storage.from(bucket).createSignedUrl(path, expiresIn);
  if (error) throw error;
  return data.signedUrl;
}

export async function createSignedUpload(bucket: string, path: string) {
  // Requires supabase-js v2 storage signed upload support
  const { data, error } = await supabaseAdmin.storage.from(bucket).createSignedUploadUrl(path);
  if (error) throw error;
  return data; // { signedUrl, path, token }
}
