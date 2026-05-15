import apiClient from "@/services/axios-api-client";
import API_ENDPOINTS from "@/services/api.config";
import { appendCompressedImage } from "@/lib/image-upload";
import { z } from "zod";

const TeamMemberSchema = z.object({
  id: z.number(),
  created_at: z.string(),
  updated_at: z.string(),
  name: z.string(),
  position: z.string(),
  image: z.string().nullable().optional(),
  is_visible: z.boolean(),
});

const TeamMembersListSchema = z.array(TeamMemberSchema);

export type TeamMember = z.infer<typeof TeamMemberSchema>;

export type CreateTeamMemberPayload = {
  name: string;
  position: string;
  image?: File | null;
  is_visible?: boolean;
};

export type UpdateTeamMemberPayload = {
  name?: string;
  position?: string;
  image?: File | null;
  is_visible?: boolean;
};

const parseTeamMembersResponse = (raw: unknown): TeamMember[] => {
  return TeamMembersListSchema.parse(Array.isArray(raw) ? raw : []);
};

const parseTeamMemberResponse = (raw: unknown): TeamMember => {
  return TeamMemberSchema.parse(raw);
};

export const getTeamMembers = async (): Promise<TeamMember[]> => {
  const response = await apiClient.get(
    API_ENDPOINTS.WEBSITE_BUILDER.TEAM_MEMBERS_BASE
  );
  return parseTeamMembersResponse(response.data);
};

export const getTeamMemberById = async (id: number): Promise<TeamMember> => {
  const response = await apiClient.get(
    `${API_ENDPOINTS.WEBSITE_BUILDER.TEAM_MEMBERS_BASE}${id}/`
  );
  return parseTeamMemberResponse(response.data);
};

export const createTeamMember = async (
  payload: CreateTeamMemberPayload
): Promise<TeamMember> => {
  const formData = new FormData();
  formData.append("name", payload.name);
  formData.append("position", payload.position);
  formData.append("is_visible", payload.is_visible === false ? "False" : "True");

  await appendCompressedImage(formData, "image", payload.image);

  const response = await apiClient.post(
    API_ENDPOINTS.WEBSITE_BUILDER.TEAM_MEMBERS_BASE,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return parseTeamMemberResponse(response.data);
};

export const updateTeamMember = async (
  id: number,
  payload: UpdateTeamMemberPayload
): Promise<TeamMember> => {
  const formData = new FormData();

  if (payload.name !== undefined) {
    formData.append("name", payload.name);
  }

  if (payload.position !== undefined) {
    formData.append("position", payload.position);
  }

  if (payload.is_visible !== undefined) {
    formData.append("is_visible", payload.is_visible ? "True" : "False");
  }

  await appendCompressedImage(formData, "image", payload.image);

  const response = await apiClient.patch(
    `${API_ENDPOINTS.WEBSITE_BUILDER.TEAM_MEMBERS_BASE}${id}/`,
    formData,
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    }
  );

  return parseTeamMemberResponse(response.data);
};

export const deleteTeamMember = async (id: number): Promise<void> => {
  await apiClient.delete(
    `${API_ENDPOINTS.WEBSITE_BUILDER.TEAM_MEMBERS_BASE}${id}/`
  );
};
