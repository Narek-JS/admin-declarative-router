import { api } from "store/api";

const extendedApi = api.injectEndpoints({
  endpoints: (build) => ({
    rolesGroup: build.query({
      query: () => ({
        url: `/roles/groups`,
        method: "GET",
      }),
    }),
    rolesById: build.query({
      query: ({ id, name }) => ({
        url: `/roles/parent/${id}`,
        method: "GET",
        params: name ? { name } : undefined,
      }),
      providesTags: ["RoleById"],
    }),
    rolePermissionsById: build.query({
      query: ({ id }) => ({
        url: `/roles/id/${id}`,
        method: "GET",
      }),
      providesTags: (_result, _error, id) => [
        { type: "RolePermissionsById", id },
      ],
    }),
    roleDelete: build.mutation<void, string | number>({
      query: (id) => ({
        url: `/roles/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["RoleById"],
    }),
    rolePermissions: build.query({
      query: ({ name }) => ({
        url: `/roles/permissions/${name}`,
        method: "GET",
      }),
    }),
    createRole: build.mutation<void, any>({
      query: (body) => ({
        url: "/roles",
        method: "POST",
        body,
      }),
      invalidatesTags: ["RoleById"],
    }),
    updateRole: build.mutation<void, any>({
      query: ({ id, ...body }) => ({
        url: `/roles/${id}`,
        method: "PUT",
        body,
      }),
      invalidatesTags: (_result, _error, { id }) => [
        "RolePermissionsById",
        { type: "RolePermissionsById", id },
      ],
    }),
  }),
});

export const {
  useRolesByIdQuery,
  useRolesGroupQuery,
  useRoleDeleteMutation,
  useCreateRoleMutation,
  useUpdateRoleMutation,
  useRolePermissionsQuery,
  useRolePermissionsByIdQuery,
} = extendedApi;
