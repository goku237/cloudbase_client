import { supabase } from "../supabaseClient";

type CreateShareInput = {
  resourceType: "file" | "folder";
  resourceId: string;
  email: string;
  role: "viewer" | "editor";
};

export async function createShare({
  resourceType,
  resourceId,
  email,
  role,
}: {
  resourceType: "file" | "folder";
  resourceId: string;
  email: string;
  role: "viewer" | "editor";
}) {
  const { data: profile } = await supabase
    .from("profiles")
    .select("id")
    .eq("email", email)
    .maybeSingle();

  if (!profile) throw new Error("User not found");

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("Not authenticated");

  const { error } = await supabase.from("shares").insert({
    resource_type: resourceType,
    resource_id: resourceId,
    grantee_user_id: profile.id,
    role,
    created_by: user.id,
  });

  if (error) throw error;
}