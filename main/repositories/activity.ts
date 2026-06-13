import { Activity, Contact, Referral, Reminder } from '../../shared/types/entities';
import { ActivityType } from '../../shared/types/enums';
import { getDatabase } from '../database';

export class ActivityRepository {
  list(types?: string[]): Activity[] {
    const db = getDatabase();
    const activities: Activity[] = [];

    const contactRows = db.prepare('SELECT * FROM contacts').all() as any[];
    const contacts = contactRows.map((row) => ({ ...row, tags: JSON.parse(row.tags || '[]') } as Contact));
    for (const contact of contacts) {
      activities.push({
        id: `activity-contact-${contact.id}`,
        type: ActivityType.ContactAdded,
        timestamp: contact.lastContactAt,
        title: `新增联系人：${contact.name}`,
        description: contact.company && contact.position
          ? `${contact.company} · ${contact.position}`
          : contact.company || contact.position || '',
        relatedId: contact.id
      });
    }

    const referralRows = db.prepare('SELECT * FROM referrals').all() as any[];
    const referrals = referralRows.map((row) => ({ ...row, feedback: JSON.parse(row.feedback || '[]') } as Referral));
    for (const referral of referrals) {
      const contact = contacts.find((c) => c.id === referral.contactId);
      const contactName = contact?.name || '未知联系人';
      for (let i = 0; i < referral.feedback.length; i++) {
        const fb = referral.feedback[i];
        activities.push({
          id: `activity-referral-${referral.id}-${i}`,
          type: ActivityType.ReferralStatusChanged,
          timestamp: fb.date,
          title: `${contactName} · ${referral.targetPosition}`,
          description: fb.content,
          relatedId: referral.id,
          extra: { contactName, targetCompany: referral.targetCompany, targetPosition: referral.targetPosition }
        });
      }
    }

    const reminders = db.prepare('SELECT * FROM reminders WHERE status = ?').all('done') as Reminder[];
    for (const reminder of reminders) {
      const contact = contacts.find((c) => c.id === reminder.contactId);
      const contactName = contact?.name || '未知联系人';
      activities.push({
        id: `activity-reminder-${reminder.id}`,
        type: ActivityType.ReminderCompleted,
        timestamp: reminder.remindAt,
        title: `提醒已完成：${contactName}`,
        description: reminder.content,
        relatedId: reminder.id,
        extra: { contactName }
      });
    }

    let filtered = activities;
    if (types && types.length > 0) {
      filtered = activities.filter((a) => types.includes(a.type));
    }

    return filtered.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
  }
}
