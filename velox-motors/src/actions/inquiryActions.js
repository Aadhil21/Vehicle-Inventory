'use server';
import prisma from '../lib/prisma';
import { getSession } from '../lib/auth-guard';
import { revalidatePath } from 'next/cache';

export async function submitInquiry(formData) {
  const session = await getSession();
  if (!session) {
    return { error: 'You must be logged in to submit an inquiry' };
  }

  try {
    const vehicleId = formData.get('vehicleId');
    const message = formData.get('message');

    if (!vehicleId || !message) {
      return { error: 'Vehicle and message are required' };
    }

    await prisma.inquiry.create({
      data: {
        userId: session.user.id,
        vehicleId,
        message,
        status: 'NEW',
      },
    });

    revalidatePath('/inquiries');
    revalidatePath('/admin/inquiries');

    return { success: true };
  } catch (error) {
    return { error: 'Failed to submit inquiry: ' + error.message };
  }
}

export async function updateInquiryStatus(id, status, adminNotes) {
  const session = await getSession();
  if (!session || session.user.role !== 'ADMIN') {
    return { error: 'Unauthorized' };
  }

  try {
    await prisma.inquiry.update({
      where: { id },
      data: {
        status,
        adminNotes: adminNotes || undefined,
      },
    });

    revalidatePath('/admin/inquiries');
    revalidatePath('/inquiries');

    return { success: true };
  } catch (error) {
    return { error: 'Failed to update inquiry: ' + error.message };
  }
}
