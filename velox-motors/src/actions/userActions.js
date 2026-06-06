'use server';
import prisma from '../lib/prisma';
import { getSession } from '../lib/auth-guard';
import bcrypt from 'bcryptjs';
import { revalidatePath } from 'next/cache';

export async function updateProfile(formData) {
  const session = await getSession();
  if (!session) {
    return { error: 'Unauthorized' };
  }

  try {
    const name = formData.get('name');
    const phone = formData.get('phone');
    const currentPassword = formData.get('currentPassword');
    const newPassword = formData.get('newPassword');

    const data = {};
    if (name) data.name = name;
    if (phone !== undefined) data.phone = phone;

    if (newPassword) {
      if (!currentPassword) {
        return { error: 'Current password is required to set a new password' };
      }

      const user = await prisma.user.findUnique({
        where: { id: session.user.id },
      });

      const isValid = await bcrypt.compare(currentPassword, user.passwordHash);
      if (!isValid) {
        return { error: 'Current password is incorrect' };
      }

      data.passwordHash = await bcrypt.hash(newPassword, 10);
    }

    await prisma.user.update({
      where: { id: session.user.id },
      data,
    });

    revalidatePath('/profile');

    return { success: true };
  } catch (error) {
    return { error: 'Failed to update profile: ' + error.message };
  }
}

export async function setUserRole(userId, role) {
  const session = await getSession();
  if (!session || session.user.role !== 'ADMIN') {
    return { error: 'Unauthorized' };
  }

  if (!['USER', 'ADMIN'].includes(role)) {
    return { error: 'Invalid role' };
  }

  try {
    await prisma.user.update({
      where: { id: userId },
      data: { role },
    });

    revalidatePath('/admin/users');

    return { success: true };
  } catch (error) {
    return { error: 'Failed to update user role: ' + error.message };
  }
}

export async function registerUser(formData) {
  try {
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');

    if (!name || !email || !password) {
      return { error: 'All fields are required' };
    }

    const existing = await prisma.user.findUnique({
      where: { email },
    });

    if (existing) {
      return { error: 'An account with this email already exists' };
    }

    const passwordHash = await bcrypt.hash(password, 10);

    await prisma.user.create({
      data: {
        name,
        email,
        passwordHash,
        role: 'USER',
      },
    });

    return { success: true };
  } catch (error) {
    return { error: 'Registration failed: ' + error.message };
  }
}
