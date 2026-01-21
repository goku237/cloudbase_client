import { supabase } from "../supabaseClient";

export async function uploadFile(file: File, folderId: string | null) {
  const user = (await supabase.auth.getUser()).data.user;
  if (!user) throw new Error("Not logged in");

  const path = `${user.id}/${Date.now()}-${file.name}`;

  // 1. Upload to storage
  const { error: uploadError } = await supabase.storage
    .from("files")
    .upload(path, file);

  if (uploadError) throw uploadError;

  // 2. Save metadata
  const { error } = await supabase.from("files").insert({
    name: file.name,
    storage_path: path,
    folder_id: folderId,
    owner_id: user.id,
  });

  if (error) throw error;
}

export async function getFiles(folderId: string | null) {
  const user = (await supabase.auth.getUser()).data.user;

  let query = supabase
    .from("files")
    .select("*")
    .eq("owner_id", user!.id);

  if (folderId === null) {
    query = query.is("folder_id", null);
  } else {
    query = query.eq("folder_id", folderId);
  }

  const { data, error } = await query;

  if (error) throw error;
  return data;
}

export async function downloadFile(path: string) {
  const { data, error } = await supabase.storage
    .from("files")
    .download(path);

  if (error) throw error;

  const url = URL.createObjectURL(data);
  window.open(url);
}

export async function deleteFile(id: string, path: string) {
  await supabase.storage.from("files").remove([path]);
  await supabase.from("files").delete().eq("id", id);
}

/* Rename file */
export async function renameFile(id: string, name: string) {
  const { error } = await supabase
    .from("files")
    .update({ name })
    .eq("id", id);

  if (error) throw error;
}

/* Move file */
export async function moveFile(
  id: string,
  folderId: string | null
) {
  let query = supabase
    .from("files")
    .update({ folder_id: folderId })
    .eq("id", id);

  const { error } = await query;

  if (error) throw error;
}
