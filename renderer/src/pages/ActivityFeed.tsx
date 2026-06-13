import { useEffect, useState } from 'react';
import { Card, Select, Tag, Timeline, Typography } from 'antd';
import { UserAddOutlined, GiftOutlined, CheckCircleOutlined } from '@ant-design/icons';
import { ActivityType } from '../../../shared/types/enums';
import { useActivityStore } from '../stores/activity';

const typeLabels: Record<ActivityType, string> = {
  [ActivityType.ContactAdded]: '新增联系人',
  [ActivityType.ReferralStatusChanged]: '内推状态',
  [ActivityType.ReminderCompleted]: '提醒完成'
};

const typeColors: Record<ActivityType, string> = {
  [ActivityType.ContactAdded]: 'blue',
  [ActivityType.ReferralStatusChanged]: 'purple',
  [ActivityType.ReminderCompleted]: 'green'
};

const typeIcons: Record<ActivityType, React.ReactNode> = {
  [ActivityType.ContactAdded]: <UserAddOutlined />,
  [ActivityType.ReferralStatusChanged]: <GiftOutlined />,
  [ActivityType.ReminderCompleted]: <CheckCircleOutlined />
};

const filterOptions = [
  { value: '', label: '全部' },
  { value: ActivityType.ContactAdded, label: '新增联系人' },
  { value: ActivityType.ReferralStatusChanged, label: '内推状态变化' },
  { value: ActivityType.ReminderCompleted, label: '提醒完成' }
];

export function ActivityFeed() {
  const { activities, load } = useActivityStore();
  const [filterType, setFilterType] = useState<string>('');

  useEffect(() => {
    const types = filterType ? [filterType] : undefined;
    void load(types);
  }, [load, filterType]);

  const timelineItems = activities.map((activity) => ({
    color: typeColors[activity.type as ActivityType],
    dot: typeIcons[activity.type as ActivityType],
    children: (
      <div className="activity-item">
        <div className="activity-header">
          <Typography.Text strong>{activity.title}</Typography.Text>
          <Tag color={typeColors[activity.type as ActivityType]}>
            {typeLabels[activity.type as ActivityType]}
          </Tag>
        </div>
        {activity.description && (
          <Typography.Text type="secondary" className="activity-desc">
            {activity.description}
          </Typography.Text>
        )}
        <Typography.Text type="secondary" className="activity-time">
          {activity.timestamp}
        </Typography.Text>
      </div>
    )
  }));

  return (
    <div className="stack">
      <Card
        title="全局动态"
        extra={
          <Select
            value={filterType}
            onChange={setFilterType}
            style={{ width: 180 }}
            options={filterOptions}
            allowClear
            placeholder="筛选类型"
          />
        }
      >
        {activities.length === 0 ? (
          <Typography.Text type="secondary" style={{ display: 'block', textAlign: 'center', padding: '40px 0' }}>
            暂无动态记录
          </Typography.Text>
        ) : (
          <Timeline
            mode="left"
            items={timelineItems}
          />
        )}
      </Card>
    </div>
  );
}
