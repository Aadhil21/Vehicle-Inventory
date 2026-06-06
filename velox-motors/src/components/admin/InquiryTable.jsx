'use client';
import { useState, useTransition } from 'react';
import { updateInquiryStatus } from '../../actions/inquiryActions';
import { useToast } from '../ui/Toast';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { formatDateShort, getInquiryStatusLabel, getInquiryStatusColor, truncate } from '../../lib/utils';
import styles from './InquiryTable.module.css';

export default function InquiryTable({ inquiries: initialInquiries }) {
  const [inquiries, setInquiries] = useState(initialInquiries);
  const { addToast } = useToast();
  const [isPending, startTransition] = useTransition();
  const [editingId, setEditingId] = useState(null);
  const [notes, setNotes] = useState('');

  const handleStatusChange = (id, newStatus) => {
    startTransition(async () => {
      const result = await updateInquiryStatus(id, newStatus, notes || undefined);
      if (result.error) {
        addToast(result.error, 'error');
      } else {
        setInquiries(inquiries.map(inq =>
          inq.id === id ? { ...inq, status: newStatus, adminNotes: notes || inq.adminNotes } : inq
        ));
        addToast(`Inquiry marked as ${newStatus}`, 'success');
        setEditingId(null);
        setNotes('');
      }
    });
  };

  const statuses = ['NEW', 'READ', 'RESPONDED', 'CLOSED'];

  return (
    <div className={styles.list}>
      {inquiries.map((inq) => (
        <div key={inq.id} className={styles.card}>
          <div className={styles.header}>
            <div>
              <span className={styles.user}>{inq.user.name}</span>
              <span className={styles.email}>{inq.user.email}</span>
            </div>
            <Badge variant="custom" color={getInquiryStatusColor(inq.status)}>
              {getInquiryStatusLabel(inq.status)}
            </Badge>
          </div>
          <div className={styles.vehicle}>
            Re: {inq.vehicle.make} {inq.vehicle.model} ({inq.vehicle.year})
          </div>
          <p className={styles.message}>{inq.message}</p>
          <div className={styles.meta}>
            <span>{formatDateShort(inq.createdAt)}</span>
          </div>

          {inq.adminNotes && (
            <div className={styles.notes}>
              <strong>Admin Notes:</strong> {inq.adminNotes}
            </div>
          )}

          {editingId === inq.id ? (
            <div className={styles.editArea}>
              <textarea
                className={styles.notesInput}
                placeholder="Add admin notes (optional)..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
              <div className={styles.statusButtons}>
                {statuses.map((s) => (
                  <Button
                    key={s}
                    size="sm"
                    variant={s === inq.status ? 'primary' : 'secondary'}
                    onClick={() => handleStatusChange(inq.id, s)}
                    disabled={isPending}
                  >
                    {getInquiryStatusLabel(s)}
                  </Button>
                ))}
                <Button size="sm" variant="ghost" onClick={() => setEditingId(null)}>
                  Cancel
                </Button>
              </div>
            </div>
          ) : (
            <Button variant="ghost" size="sm" onClick={() => { setEditingId(inq.id); setNotes(inq.adminNotes || ''); }}>
              Update Status
            </Button>
          )}
        </div>
      ))}
    </div>
  );
}
