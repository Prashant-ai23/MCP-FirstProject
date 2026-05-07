import dotenv from 'dotenv';
import mongoose from 'mongoose';
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { connectDatabase } from './index.js';
import { User } from './models/User.js';

dotenv.config();

async function ensureDatabase() {
  await connectDatabase();
}

function serializeContent(value) {
  return {
    content: [
      {
        type: 'text',
        text: JSON.stringify(value, null, 2),
      },
    ],
  };
}

const server = new McpServer({
  name: 'mcp-firstproject-auth-tools',
  version: '1.0.0',
});

server.tool(
  'auth_health_check',
  'Check MongoDB connectivity and basic auth datastore status.',
  {},
  async () => {
    await ensureDatabase();
    const userCount = await User.countDocuments();

    return serializeContent({
      ok: true,
      database: mongoose.connection.name,
      host: mongoose.connection.host,
      readyState: mongoose.connection.readyState,
      userCount,
    });
  },
);

server.tool(
  'auth_list_users',
  'List registered users from MongoDB without exposing passwords.',
  {
    limit: z.number().int().min(1).max(100).optional(),
  },
  async ({ limit = 20 }) => {
    await ensureDatabase();
    const users = await User.find({}, { password: 0 })
      .sort({ createdAt: -1 })
      .limit(limit)
      .lean();

    return serializeContent({
      ok: true,
      count: users.length,
      users,
    });
  },
);

server.tool(
  'auth_find_user',
  'Find a registered user by username or mobile number.',
  {
    username: z.string().trim().min(1).optional(),
    mobile: z.string().trim().min(1).optional(),
  },
  async ({ username, mobile }) => {
    await ensureDatabase();

    if (!username && !mobile) {
      throw new Error('Provide either username or mobile.');
    }

    const query = username ? { username } : { mobile };
    const user = await User.findOne(query, { password: 0 }).lean();

    return serializeContent({
      ok: Boolean(user),
      user,
    });
  },
);

server.tool(
  'auth_register_user',
  'Create a new user in MongoDB for the auth demo.',
  {
    username: z.string().trim().min(1),
    password: z.string().min(1),
    mobile: z.string().trim().min(10),
  },
  async ({ username, password, mobile }) => {
    await ensureDatabase();

    try {
      const user = await User.create({ username, password, mobile });

      return serializeContent({
        ok: true,
        user: {
          id: user.id,
          username: user.username,
          mobile: user.mobile,
        },
      });
    } catch (error) {
      if (error?.code === 11000) {
        const duplicateField = Object.keys(error.keyPattern ?? {})[0];
        throw new Error(
          duplicateField === 'mobile'
            ? 'That mobile number is already registered.'
            : 'That username is already registered.',
        );
      }

      throw error;
    }
  },
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});