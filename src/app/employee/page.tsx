import DashboardLayout from "@/components/layout/DashboardLayout";

export default function EmployeeDashboardPage() {
  return (
    <DashboardLayout
      title="Employee Dashboard"
      subtitle="Welcome back. Here's your work for today."
    >
      {/* Stats */}
      <section className="grid grid-cols-1 gap-6 md:grid-cols-3">
        <StatCard title="Assigned Tasks" value="12" />
        <StatCard title="In Progress" value="5" />
        <StatCard title="Completed" value="31" />
      </section>

      {/* My Tasks */}
      <section className="mt-8 rounded-xl border border-neutral-800 bg-[#111111] p-6">
        <h2 className="mb-6 text-xl font-semibold">
          My Tasks
        </h2>

        <div className="space-y-4">
          <TaskItem
            title="Update Client A Homepage"
            priority="High"
            status="In Progress"
          />

          <TaskItem
            title="Prepare Client Proposal"
            priority="Medium"
            status="Pending"
          />

          <TaskItem
            title="Review Marketing Content"
            priority="Low"
            status="Completed"
          />
        </div>
      </section>
    </DashboardLayout>
  );
}

type StatCardProps = {
  title: string;
  value: string;
};

function StatCard({ title, value }: StatCardProps) {
  return (
    <div className="rounded-xl border border-neutral-800 bg-[#111111] p-6">
      <p className="text-sm text-neutral-400">{title}</p>

      <h2 className="mt-4 text-4xl font-bold text-[#FF4336]">
        {value}
      </h2>
    </div>
  );
}

type TaskItemProps = {
  title: string;
  priority: string;
  status: string;
};

function TaskItem({
  title,
  priority,
  status,
}: TaskItemProps) {
  return (
    <div className="flex items-center justify-between rounded-lg border border-neutral-800 bg-neutral-900 p-4">
      <div>
        <h3 className="font-semibold">{title}</h3>

        <p className="text-sm text-neutral-400">
          Priority: {priority}
        </p>
      </div>

      <span className="rounded-md bg-[#FF4336] px-3 py-1 text-sm text-white">
        {status}
      </span>
    </div>
  );
}