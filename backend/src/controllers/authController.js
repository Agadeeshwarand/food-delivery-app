import bcrypt from 'bcryptjs';
import { z } from 'zod';
import { prisma } from '../config/prisma.js';
import { created, fail, ok } from '../utils/response.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { signToken } from '../services/jwtService.js';

const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  address: z.string().optional(),
  role: z.enum(['CUSTOMER', 'ADMIN']).optional(),
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
});

export const register = asyncHandler(async (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    return fail(res, 400, 'Invalid input', parsed.error.flatten());
  }

  const { name, email, password, address, role } = parsed.data;

  const exists = await prisma.user.findUnique({ where: { email } });
  if (exists) return fail(res, 409, 'Email already registered');

  const hashed = await bcrypt.hash(password, 10);
  const user = await prisma.user.create({
    data: { name, email, password: hashed, address, role: role || 'CUSTOMER' },
    select: { id: true, name: true, email: true, role: true, address: true, createdAt: true },
  });

  const token = signToken(user);
  return created(res, { user, token }, 'Registered');
});

export const login = asyncHandler(async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) return fail(res, 400, 'Invalid input', parsed.error.flatten());

  const { email, password } = parsed.data;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return fail(res, 401, 'Invalid credentials');

  const okPass = await bcrypt.compare(password, user.password);
  if (!okPass) return fail(res, 401, 'Invalid credentials');

  const safeUser = { id: user.id, name: user.name, email: user.email, role: user.role, address: user.address };
  const token = signToken(safeUser);
  return ok(res, { user: safeUser, token }, 'Logged in');
});

