export interface Task {
  id: string;
  title: string;
  description?: string;
  priority: '높음' | '중간' | '낮음';
  category: '업무' | '개인' | '공부';
  status: 'todo' | 'done';
  createdAt: string;
}

export interface TasksData {
  tasks: Task[];
}
