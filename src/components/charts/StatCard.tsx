interface StatCardProps {
  title: string;
  value: string | number;
  icon: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  color?: 'blue' | 'green' | 'yellow' | 'red' | 'purple';
}

const colorMap = {
  blue: 'bg-accent-50 border-accent-200',
  green: 'bg-success-50 border-success-500',
  yellow: 'bg-warning-50 border-warning-500',
  red: 'bg-danger-50 border-danger-500',
  purple: 'bg-purple-50 border-purple-200',
};

export function StatCard({ title, value, icon, change, changeType = 'neutral', color = 'blue' }: StatCardProps) {
  return (
    <div className={`rounded-xl border-l-4 bg-white p-5 shadow-sm ${colorMap[color]}`}>
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 font-medium">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
          {change && (
            <p className={`text-xs mt-1 ${
              changeType === 'positive' ? 'text-green-600' : 
              changeType === 'negative' ? 'text-red-600' : 'text-gray-500'
            }`}>
              {change}
            </p>
          )}
        </div>
        <span className="text-3xl">{icon}</span>
      </div>
    </div>
  );
}
