import { supabase } from "../supabaseClient";

export async function getFolders(parentId: string | null) {
  let query = supabase
    .from("folders")
    .select("id, name")
    .order("created_at", { ascending: true });

  if (parentId === null) {
    query = query.is("parent_id", null);
  } else {
    query = query.eq("parent_id", parentId);
  }

  const { data, error } = await query;
  if (error) throw error;
  return data || [];
}

export async function createFolder(name: string, parentId: string | null) {
  const {
    data: { user },
    error: userError,
  } = await supabase.auth.getUser();

  if (userError || !user) {
    throw new Error("Not authenticated");
  }

  const { error } = await supabase.from("folders").insert({
    name,
    parent_id: parentId,
    owner_id: user.id, // 🔴 THIS WAS THE PROBLEM
  });

  if (error) {
    console.error("Create folder error:", error);
    throw error;
  }
}

export async function deleteFolder(id: string) {
  const { error } = await supabase.from("folders").delete().eq("id", id);
  if (error) throw error;
}

export async function getFolderPath(folderId: string) {
  const path: { id: string; name: string; parent_id: string | null }[] = [];
  let currentId: string | null = folderId;

  while (currentId) {
    const { data, error } = await supabase
      .from("folders")
      .select("id, name, parent_id")
      .eq("id", currentId)
      .single();

    if (error) throw error;

    path.push(data);
    currentId = data.parent_id;
  }

  return path.reverse();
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

/* Rename folder */
export async function renameFolder(id: string, name: string) {
  const { error } = await supabase
    .from("folders")
    .update({ name })
    .eq("id", id);

  if (error) throw error;
}

/* Move folder */
export async function moveFolder(id: string, parentId: string | null) {
  const { error } = await supabase
    .from("folders")
    .update({ parent_id: parentId })
    .eq("id", id);

  if (error) throw error;
}