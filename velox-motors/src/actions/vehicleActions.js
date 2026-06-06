'use server';
import prisma from '../lib/prisma';
import { getSession } from '../lib/auth-guard';
import { revalidatePath } from 'next/cache';

export async function createVehicle(formData) {
  const session = await getSession();
  if (!session || session.user.role !== 'ADMIN') {
    return { error: 'Unauthorized' };
  }

  try {
    const type = formData.get('type');
    const make = formData.get('make');
    const model = formData.get('model');
    const year = parseInt(formData.get('year'));
    const price = parseFloat(formData.get('price'));
    const description = formData.get('description');
    const featured = formData.get('featured') === 'true';
    const status = formData.get('status') || 'AVAILABLE';
    const specsStr = formData.get('specs');

    const vehicle = await prisma.vehicle.create({
      data: {
        type,
        make,
        model,
        year,
        price,
        currency: 'EUR',
        description,
        specs: specsStr || '{}',
        images: '[]',
        status,
        featured,
      },
    });

    revalidatePath('/catalog');
    revalidatePath('/admin/vehicles');
    revalidatePath('/');

    return { success: true, vehicle };
  } catch (error) {
    return { error: 'Failed to create vehicle: ' + error.message };
  }
}

export async function updateVehicle(id, formData) {
  const session = await getSession();
  if (!session || session.user.role !== 'ADMIN') {
    return { error: 'Unauthorized' };
  }

  try {
    const data = {};
    
    const type = formData.get('type');
    if (type) data.type = type;
    
    const make = formData.get('make');
    if (make) data.make = make;
    
    const model = formData.get('model');
    if (model) data.model = model;
    
    const year = formData.get('year');
    if (year) data.year = parseInt(year);
    
    const price = formData.get('price');
    if (price) data.price = parseFloat(price);
    
    const description = formData.get('description');
    if (description) data.description = description;
    
    const status = formData.get('status');
    if (status) data.status = status;
    
    const featured = formData.get('featured');
    if (featured !== null) data.featured = featured === 'true';
    
    const specs = formData.get('specs');
    if (specs) data.specs = specs;

    const vehicle = await prisma.vehicle.update({
      where: { id },
      data,
    });

    revalidatePath('/catalog');
    revalidatePath(`/vehicle/${id}`);
    revalidatePath('/admin/vehicles');
    revalidatePath('/');

    return { success: true, vehicle };
  } catch (error) {
    return { error: 'Failed to update vehicle: ' + error.message };
  }
}

export async function deleteVehicle(id) {
  const session = await getSession();
  if (!session || session.user.role !== 'ADMIN') {
    return { error: 'Unauthorized' };
  }

  try {
    await prisma.vehicle.delete({ where: { id } });

    revalidatePath('/catalog');
    revalidatePath('/admin/vehicles');
    revalidatePath('/');

    return { success: true };
  } catch (error) {
    return { error: 'Failed to delete vehicle: ' + error.message };
  }
}

export async function toggleFeatured(id) {
  const session = await getSession();
  if (!session || session.user.role !== 'ADMIN') {
    return { error: 'Unauthorized' };
  }

  try {
    const vehicle = await prisma.vehicle.findUnique({ where: { id } });
    if (!vehicle) return { error: 'Vehicle not found' };

    const updated = await prisma.vehicle.update({
      where: { id },
      data: { featured: !vehicle.featured },
    });

    revalidatePath('/admin/vehicles');
    revalidatePath('/');

    return { success: true, featured: updated.featured };
  } catch (error) {
    return { error: 'Failed to toggle featured: ' + error.message };
  }
}
