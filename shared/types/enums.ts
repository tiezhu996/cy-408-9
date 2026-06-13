export enum ReferralStatus {
  Requested = 'requested',
  Submitted = 'submitted',
  Interviewing = 'interviewing',
  Passed = 'passed',
  Rejected = 'rejected',
  Onboarded = 'onboarded'
}

export enum RelationType {
  Colleague = 'colleague',
  ExColleague = 'ex_colleague',
  Friend = 'friend',
  Recruiter = 'recruiter',
  Alumni = 'alumni',
  Other = 'other'
}

export enum ReminderStatus {
  Pending = 'pending',
  Done = 'done',
  Ignored = 'ignored'
}

export enum ActivityType {
  ContactAdded = 'contact_added',
  ReferralStatusChanged = 'referral_status_changed',
  ReminderCompleted = 'reminder_completed'
}
