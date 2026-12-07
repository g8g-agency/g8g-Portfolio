import type { CollectionConfig } from 'payload'

export type UserRole = 'admin' | 'editor'

export function resolveUserRoleOnCreate(params: {
  existingUserCount: number
  actorRole?: string | null
  requestedRole?: string | null
}): UserRole {
  if (params.existingUserCount === 0) {
    return 'admin'
  }

  if (params.actorRole === 'admin' && params.requestedRole === 'admin') {
    return 'admin'
  }

  return 'editor'
}

export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'role', 'updatedAt'],
  },
  access: {
    read: ({ req: { user } }) => {
      if (!user) return false
      if (user.role === 'admin') return true
      return { id: { equals: user.id } }
    },
    create: ({ req: { user } }) => user?.role === 'admin',
    update: ({ req: { user } }) => {
      if (!user) return false
      if (user.role === 'admin') return true
      return { id: { equals: user.id } }
    },
    delete: ({ req: { user } }) => user?.role === 'admin',
  },
  hooks: {
    beforeChange: [
      async ({ data, operation, req }) => {
        if (operation === 'create' && data) {
          const { totalDocs } = await req.payload.count({
            collection: 'users',
            req,
          })
          data.role = resolveUserRoleOnCreate({
            existingUserCount: totalDocs,
            actorRole: req.user?.role,
            requestedRole: data.role,
          })
        }
        return data
      },
    ],
  },
  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,
    },
    {
      name: 'role',
      type: 'select',
      required: true,
      defaultValue: 'editor',
      options: [
        { label: 'Admin', value: 'admin' },
        { label: 'Editor', value: 'editor' },
      ],
      saveToJWT: true,
      access: {
        update: ({ req: { user } }) => user?.role === 'admin',
      },
    },
  ],
}
