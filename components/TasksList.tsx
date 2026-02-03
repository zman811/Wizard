import React from 'react';
import { Task } from '../types';
import { isTaskOnCooldown } from '../gameLogic';

interface TasksListProps {
  tasks: Task[];
  onCompleteTask: (task: Task) => void;
}

const TasksList: React.FC<TasksListProps> = ({ tasks, onCompleteTask }) => {
  return (
    <div className="tasks-section">
      <h3>Daily Tasks</h3>
      <div className="tasks-list">
        {tasks.map(task => {
          const isOnCooldown = isTaskOnCooldown(task);
          const canComplete = !task.completed && !isOnCooldown;

          return (
            <div key={task.id} className="task-item">
              <div className="task-info">
                <div className="task-name">{task.icon} {task.name}</div>
                <div className="task-description">{task.description}</div>
                <div className="task-rewards">
                  Rewards: {task.rewards.experience} XP
                  {task.rewards.mana ? `, +${task.rewards.mana} Mana` : ''}
                  {task.rewards.mind ? `, +${task.rewards.mind} Mind` : ''}
                </div>
              </div>
              <button
                className="task-btn"
                disabled={!canComplete}
                onClick={() => onCompleteTask(task)}
              >
                {task.completed ? 'Completed' : isOnCooldown ? 'Cooldown' : 'Complete'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default TasksList;