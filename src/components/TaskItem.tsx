import type { Task } from "../types";

interface TaskItemProps {
  task: Task;
}

function TaskItem({ task }: TaskItemProps) {
  return (
    <div>
      <input
        type="checkbox"
        checked={task.completed}
        readOnly
      />

      <span>{task.title}</span>
    </div>
  );
}

export default TaskItem;