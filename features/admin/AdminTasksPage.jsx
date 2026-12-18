import TasksView from "@/components/tasks/TasksView";

export default function AdminTasksPage() {
  return (
    <TasksView
      title="Workspace Tasks"
      subtitle="All tasks across the company with assignees, projects, and due dates."
    />
  );
}
