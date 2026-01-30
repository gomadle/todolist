'use client';

import { useEffect, useState, useCallback } from 'react';
import { Task, TasksData } from '@/types/task';
import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  DragEndEvent,
} from '@dnd-kit/core';
import {
  arrayMove,
  SortableContext,
  sortableKeyboardCoordinates,
  useSortable,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import {
  GripVertical,
  Plus,
  Pencil,
  Trash2,
  Circle,
  CheckCircle2,
  AlertCircle,
  Clock,
  Briefcase,
  User,
  BookOpen,
} from 'lucide-react';

interface SortableTaskProps {
  task: Task;
  onStatusChange: (id: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (id: string) => void;
}

function SortableTask({ task, onStatusChange, onEdit, onDelete }: SortableTaskProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case '높음':
        return 'bg-red-50 text-red-600 border-red-100';
      case '중간':
        return 'bg-yellow-50 text-yellow-600 border-yellow-100';
      case '낮음':
        return 'bg-green-50 text-green-600 border-green-100';
      default:
        return 'bg-gray-50 text-gray-500 border-gray-100';
    }
  };

  const getCategoryStyle = (category: string) => {
    switch (category) {
      case '업무':
        return 'bg-blue-50 text-blue-600 font-medium';
      case '개인':
        return 'bg-purple-50 text-purple-600 font-medium';
      case '공부':
        return 'bg-emerald-50 text-emerald-600 font-medium';
      default:
        return 'bg-gray-50 text-gray-500';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case '업무':
        return <Briefcase className="w-3.5 h-3.5" />;
      case '개인':
        return <User className="w-3.5 h-3.5" />;
      case '공부':
        return <BookOpen className="w-3.5 h-3.5" />;
      default:
        return null;
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case '높음':
        return <AlertCircle className="w-4 h-4 text-red-500" />;
      case '중간':
        return <Clock className="w-4 h-4 text-yellow-500" />;
      case '낮음':
        return <Circle className="w-4 h-4 text-green-500" />;
      default:
        return null;
    }
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`bg-white border border-gray-100 rounded-2xl p-4 sm:p-5 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-100 transition-all group ${task.status === 'done' ? 'bg-gray-50 opacity-80' : ''
        } ${isDragging ? 'shadow-2xl shadow-indigo-200 z-50 ring-2 ring-indigo-500 rotate-2' : ''}`}
    >
      <div className="flex items-start gap-4">
        <button
          {...attributes}
          {...listeners}
          className="mt-1 p-1.5 text-gray-300 hover:text-indigo-500 hover:bg-indigo-50 rounded-lg cursor-grab active:cursor-grabbing transition-colors"
          title="드래그하여 순서 변경"
        >
          <GripVertical className="w-5 h-5" />
        </button>
        <button
          onClick={() => onStatusChange(task.id)}
          className="mt-0.5 hover:scale-110 transition-transform focus:outline-none"
          title={task.status === 'done' ? '미완료로 변경' : '완료로 변경'}
        >
          {task.status === 'done' ? (
            <CheckCircle2 className="w-6 h-6 text-indigo-500 fill-indigo-50" />
          ) : (
            <Circle className="w-6 h-6 text-gray-300 hover:text-indigo-500" />
          )}
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <h3
              className={`font-semibold text-lg leading-snug ${task.status === 'done' ? 'line-through text-gray-400 decoration-2 decoration-gray-300' : 'text-gray-900 group-hover:text-indigo-700 transition-colors'
                }`}
            >
              {task.title}
            </h3>
          </div>

          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className={`px-2.5 py-1 text-xs rounded-full border flex items-center gap-1.5 ${getPriorityStyle(task.priority)}`}>
              {getPriorityIcon(task.priority)}
              {task.priority}
            </span>
            <span className={`px-2.5 py-1 text-xs rounded-full flex items-center gap-1.5 ${getCategoryStyle(task.category)}`}>
              {getCategoryIcon(task.category)}
              {task.category}
            </span>
          </div>

          {task.description && (
            <p className={`text-sm mb-3 ${task.status === 'done' ? 'text-gray-400' : 'text-gray-600'}`}>
              {task.description}
            </p>
          )}

          <div className="flex items-center gap-4 mt-1 text-xs text-gray-400 font-medium">
            <span>생성: {new Date(task.createdAt).toLocaleDateString('ko-KR')}</span>
          </div>
        </div>
        <div className="flex gap-1 opacity-100 sm:opacity-0 group-hover:opacity-100 transition-opacity">
          <button
            onClick={() => onEdit(task)}
            className="p-2 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
            title="수정"
          >
            <Pencil className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(task.id)}
            className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all"
            title="삭제"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [filter, setFilter] = useState<'all' | 'todo' | 'done'>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | '업무' | '개인' | '공부'>('all');
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [newTask, setNewTask] = useState({
    title: '',
    description: '',
    priority: '중간' as '높음' | '중간' | '낮음',
    category: '업무' as '업무' | '개인' | '공부',
  });

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const STORAGE_KEY = 'todo-dashboard-tasks';

  const getDefaultTasks = (): Task[] => [
    {
      id: '1',
      title: '환영합니다! 첫 번째 할 일을 추가해보세요',
      description: '이 할 일을 삭제하고 새로운 할 일을 추가해보세요.',
      priority: '중간',
      category: '개인',
      status: 'todo',
      createdAt: new Date().toISOString(),
    },
  ];

  const fetchTasks = useCallback(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const data: TasksData = JSON.parse(stored);
        setTasks(data.tasks);
      } else {
        const defaultTasks = getDefaultTasks();
        setTasks(defaultTasks);
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ tasks: defaultTasks }));
      }
      setLastUpdated(new Date());
    } catch (error) {
      console.error('Failed to fetch tasks:', error);
      setTasks(getDefaultTasks());
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchTasks();
    // localStorage 변경 감지 (다른 탭에서 변경 시)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) {
        fetchTasks();
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [fetchTasks]);

  const saveTasks = useCallback((newTasks: Task[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ tasks: newTasks }));
    setTasks(newTasks);
    setLastUpdated(new Date());
  }, []);

  const addTask = () => {
    if (!newTask.title.trim()) return;
    const task: Task = {
      id: String(Date.now()),
      title: newTask.title,
      description: newTask.description || '',
      priority: newTask.priority,
      category: newTask.category,
      status: 'todo',
      createdAt: new Date().toISOString(),
    };
    saveTasks([...tasks, task]);
    setNewTask({ title: '', description: '', priority: '중간', category: '업무' });
    setShowAddForm(false);
  };

  const deleteTask = (id: string) => {
    saveTasks(tasks.filter((t) => t.id !== id));
  };

  const updateTask = (updates: Partial<Task> & { id: string }) => {
    saveTasks(
      tasks.map((t) => (t.id === updates.id ? { ...t, ...updates } : t))
    );
  };

  const reorderTasks = (newTasks: Task[]) => {
    saveTasks(newTasks);
  };

  const toggleStatus = (id: string) => {
    const task = tasks.find((t) => t.id === id);
    if (task) {
      updateTask({ id, status: task.status === 'done' ? 'todo' : 'done' });
    }
  };

  const saveEditingTask = () => {
    if (!editingTask || !editingTask.title.trim()) return;
    updateTask({
      id: editingTask.id,
      title: editingTask.title,
      description: editingTask.description,
      priority: editingTask.priority,
      category: editingTask.category,
      status: editingTask.status,
    });
    setEditingTask(null);
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      const oldIndex = tasks.findIndex((task) => task.id === active.id);
      const newIndex = tasks.findIndex((task) => task.id === over.id);
      const newTasks = arrayMove(tasks, oldIndex, newIndex);
      setTasks(newTasks);
      reorderTasks(newTasks);
    }
  };

  const filteredTasks = tasks.filter((task) => {
    const statusMatch = filter === 'all' || task.status === filter;
    const categoryMatch = categoryFilter === 'all' || task.category === categoryFilter;
    return statusMatch && categoryMatch;
  });

  const stats = {
    total: tasks.length,
    done: tasks.filter((t) => t.status === 'done').length,
    todo: tasks.filter((t) => t.status === 'todo').length,
  };

  const getPriorityStyle = (priority: string) => {
    switch (priority) {
      case '높음': return 'bg-red-50 text-red-600 border-red-100';
      case '중간': return 'bg-yellow-50 text-yellow-600 border-yellow-100';
      case '낮음': return 'bg-green-50 text-green-600 border-green-100';
      default: return 'bg-gray-50 text-gray-500 border-gray-100';
    }
  };

  const getCategoryStyle = (category: string) => {
    switch (category) {
      case '업무': return 'bg-blue-50 text-blue-600 border border-blue-100';
      case '개인': return 'bg-purple-50 text-purple-600 border border-purple-100';
      case '공부': return 'bg-emerald-50 text-emerald-600 border border-emerald-100';
      default: return 'bg-gray-50 text-gray-500';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500">로딩 중...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Background decoration - subtle */}
      <div className="fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-100/40 via-white to-white pointer-events-none" />

      {/* Edit Modal */}
      {editingTask && (
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white border border-gray-100 rounded-2xl p-6 w-full max-w-lg shadow-2xl shadow-gray-200/50">
            <h2 className="text-xl font-bold mb-6 text-gray-800">작업 수정</h2>
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">제목 *</label>
                <input
                  type="text"
                  value={editingTask.title}
                  onChange={(e) => setEditingTask({ ...editingTask, title: e.target.value })}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-gray-900 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">설명</label>
                <textarea
                  value={editingTask.description || ''}
                  onChange={(e) => setEditingTask({ ...editingTask, description: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 text-gray-900 resize-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">상태</label>
                <div className="flex gap-2">
                  {(['todo', 'done'] as const).map((status) => (
                    <button
                      key={status}
                      onClick={() => setEditingTask({ ...editingTask, status })}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${editingTask.status === status
                        ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                        }`}
                    >
                      {status === 'todo' ? '미완료' : '완료'}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">우선순위</label>
                <div className="flex gap-2">
                  {(['낮음', '중간', '높음'] as const).map((priority) => (
                    <button
                      key={priority}
                      onClick={() => setEditingTask({ ...editingTask, priority })}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all border ${editingTask.priority === priority
                        ? getPriorityStyle(priority)
                        : 'bg-gray-50 text-gray-500 hover:bg-gray-100 border-transparent'
                        }`}
                    >
                      {priority}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">카테고리</label>
                <div className="flex gap-2">
                  {(['업무', '개인', '공부'] as const).map((category) => (
                    <button
                      key={category}
                      onClick={() => setEditingTask({ ...editingTask, category })}
                      className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${editingTask.category === category
                        ? getCategoryStyle(category)
                        : 'bg-gray-50 text-gray-500 hover:bg-gray-100'
                        }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex gap-3 pt-4">
                <button
                  onClick={saveEditingTask}
                  disabled={!editingTask.title.trim()}
                  className="flex-1 px-6 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-300 disabled:text-gray-500 text-white rounded-xl font-medium shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5"
                >
                  저장하기
                </button>
                <button
                  onClick={() => setEditingTask(null)}
                  className="flex-1 px-6 py-2.5 bg-white border border-gray-200 hover:bg-gray-50 text-gray-700 rounded-xl font-medium transition-colors"
                >
                  취소
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="relative max-w-5xl mx-auto px-6 py-12">
        {/* Header */}
        <header className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-2">
              Todo <span className="text-indigo-600">Dashboard</span>
            </h1>
            <p className="text-gray-500 font-medium">오늘의 할 일을 깔끔하게 관리하세요.</p>
          </div>
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2 text-sm text-gray-400 bg-white px-3 py-1.5 rounded-full shadow-sm border border-gray-100">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              {lastUpdated && (
                <span>동기화됨: {lastUpdated.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })}</span>
              )}
            </div>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-medium shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5 active:translate-y-0"
            >
              <Plus className="w-5 h-5" />
              새 작업
            </button>
          </div>
        </header>

        {/* Add Task Form */}
        <div className={`overflow-hidden transition-all duration-300 ease-in-out ${showAddForm ? 'max-h-[500px] opacity-100 mb-8' : 'max-h-0 opacity-0 mb-0'}`}>
          <div className="bg-white border border-gray-100 rounded-2xl p-6 shadow-xl shadow-gray-200/40">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <span className="w-1 h-6 bg-indigo-500 rounded-full"></span>
                새로운 작업 추가
              </h2>
              <button onClick={() => setShowAddForm(false)} className="text-gray-400 hover:text-gray-600">
                <span className="sr-only">Close</span>
              </button>
            </div>
            <div className="space-y-5">
              <div>
                <input
                  type="text"
                  value={newTask.title}
                  onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                  placeholder="무엇을 해야 하나요?"
                  className="w-full px-0 py-3 bg-transparent border-b-2 border-gray-100 focus:border-indigo-500 text-xl font-medium text-gray-900 placeholder-gray-300 focus:outline-none transition-colors"
                  autoFocus={showAddForm}
                />
              </div>
              <div>
                <textarea
                  value={newTask.description}
                  onChange={(e) => setNewTask({ ...newTask, description: e.target.value })}
                  placeholder="메모를 남겨주세요 (선택)"
                  rows={2}
                  className="w-full px-4 py-3 bg-gray-50 border-none rounded-xl text-gray-600 placeholder-gray-400 focus:ring-2 focus:ring-indigo-100 resize-none"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">우선순위</label>
                  <div className="flex gap-2">
                    {(['낮음', '중간', '높음'] as const).map((priority) => (
                      <button
                        key={priority}
                        onClick={() => setNewTask({ ...newTask, priority })}
                        className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all border ${newTask.priority === priority
                          ? getPriorityStyle(priority)
                          : 'bg-white text-gray-400 border-gray-100 hover:border-gray-300'
                          }`}
                      >
                        {priority}
                      </button>
                    ))}
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">카테고리</label>
                  <div className="flex gap-2">
                    {(['업무', '개인', '공부'] as const).map((category) => (
                      <button
                        key={category}
                        onClick={() => setNewTask({ ...newTask, category })}
                        className={`flex-1 px-3 py-2 rounded-lg text-sm font-medium transition-all ${newTask.category === category
                          ? getCategoryStyle(category)
                          : 'bg-white text-gray-400 border border-gray-100 hover:border-gray-300'
                          }`}
                      >
                        {category}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => {
                    setShowAddForm(false);
                    setNewTask({ title: '', description: '', priority: '중간', category: '업무' });
                  }}
                  className="px-6 py-2.5 text-gray-500 hover:bg-gray-100 rounded-xl font-medium transition-colors"
                >
                  취소
                </button>
                <button
                  onClick={addTask}
                  disabled={!newTask.title.trim()}
                  className="px-8 py-2.5 bg-indigo-600 hover:bg-indigo-700 disabled:bg-gray-200 disabled:text-gray-400 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 transition-all hover:-translate-y-0.5"
                >
                  추가하기
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-3 gap-6 mb-10">
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">전체 작업</p>
            <p className="text-3xl font-extrabold text-gray-900">{stats.total}</p>
          </div>
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <p className="text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">완료됨</p>
            <p className="text-3xl font-extrabold text-indigo-600">{stats.done}</p>
          </div>
          <div className="bg-white border border-gray-100 rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow">
            <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-1">남은 작업</p>
            <p className="text-3xl font-extrabold text-gray-700">{stats.todo}</p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="bg-white border border-gray-100 rounded-2xl p-6 mb-10 shadow-sm">
          <div className="flex justify-between text-sm mb-3">
            <span className="font-bold text-gray-700">진행 상황</span>
            <span className="font-bold text-indigo-600">
              {stats.total > 0 ? Math.round((stats.done / stats.total) * 100) : 0}% 완료
            </span>
          </div>
          <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
            <div
              className="h-full bg-indigo-500 rounded-full transition-all duration-1000 ease-out"
              style={{ width: `${stats.total > 0 ? (stats.done / stats.total) * 100 : 0}%` }}
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 mb-8 sticky top-4 z-10 bg-gray-50/90 backdrop-blur-md py-4 -mx-4 px-4 rounded-2xl transition-all">
          <div className="flex gap-1 bg-white p-1 rounded-xl border border-gray-200 shadow-sm">
            {(['all', 'todo', 'done'] as const).map((status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${filter === status
                  ? 'bg-gray-900 text-white shadow-sm'
                  : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50'
                  }`}
              >
                {status === 'all' ? '전체' : status === 'todo' ? '할 일' : '완료'}
              </button>
            ))}
          </div>
          <div className="flex gap-1 overflow-x-auto max-w-full pb-1 sm:pb-0 hide-scrollbar">
            {(['all', '업무', '개인', '공부'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategoryFilter(cat)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium whitespace-nowrap transition-all border ${categoryFilter === cat
                  ? cat === 'all' ? 'bg-gray-900 text-white border-gray-900' : getCategoryStyle(cat) + ' shadow-sm'
                  : 'bg-transparent text-gray-500 border-transparent hover:bg-white hover:border-gray-200'
                  }`}
              >
                {cat === 'all' ? '모든 카테고리' : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Task List */}
        <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
          <SortableContext items={filteredTasks.map((task) => task.id)} strategy={verticalListSortingStrategy}>
            <div className="space-y-4">
              {filteredTasks.length === 0 ? (
                <div className="bg-white border border-gray-100 border-dashed rounded-2xl p-12 text-center">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-300">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <p className="text-gray-900 font-medium text-lg">작업이 없습니다</p>
                  <p className="text-gray-500 mt-1">새로운 작업을 추가하거나 필터를 변경해보세요.</p>
                </div>
              ) : (
                filteredTasks.map((task) => (
                  <SortableTask
                    key={task.id}
                    task={task}
                    onStatusChange={toggleStatus}
                    onEdit={setEditingTask}
                    onDelete={deleteTask}
                  />
                ))
              )}
            </div>
          </SortableContext>
        </DndContext>

        {/* Footer */}
        <footer className="mt-16 text-center">
          <p className="text-sm text-gray-400">데이터는 브라우저에 안전하게 저장됩니다.</p>
          <div className="flex items-center justify-center gap-2 mt-2">
            <div className="h-px w-8 bg-gray-200"></div>
            <p className="text-xs text-indigo-300 font-medium pointer-events-none">DESIGNED WITH STITCH WORKFLOW</p>
            <div className="h-px w-8 bg-gray-200"></div>
          </div>
        </footer>
      </div>
    </div>
  );
}
