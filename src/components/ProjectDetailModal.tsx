/**
 * ProjectDetailModal - Full Live Application Workbench for TaskFlow & Project Catalog
 * Directly runs the interactive project with live state management, filtering, and external links
 */

import React, { useState, useEffect } from 'react';
import {
  X,
  ExternalLink,
  Github,
  CheckSquare,
  Plus,
  Trash2,
  CheckCircle2,
  Circle,
  Filter,
  Layers,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react';

export interface ProjectInfo {
  id: string;
  number: string;
  title: string;
  category: string;
  description: string;
  tech: string[];
  githubUrl: string;
  liveUrl: string;
}

export const ALL_PROJECTS: ProjectInfo[] = [
  {
    id: 'taskflow',
    number: '01',
    title: 'TaskFlow',
    category: 'WEB APPLICATION',
    description:
      'A modern and intuitive task management web application to help users organize their work, set priorities and track progress efficiently.',
    tech: ['React', 'Tailwind CSS', 'Node.js', 'MongoDB'],
    githubUrl: 'https://github.com/topics/task-management-app',
    liveUrl: 'https://github.com/topics/task-management-app',
  },
  {
    id: 'portfolio',
    number: '02',
    title: 'Personal Portfolio',
    category: 'PORTFOLIO WEBSITE',
    description:
      'A responsive and modern portfolio website built with Next.js and Tailwind CSS. It showcases my skills, projects and journey as a web developer.',
    tech: ['Next.js', 'Tailwind CSS', 'TypeScript', 'Vercel'],
    githubUrl: 'https://github.com',
    liveUrl: '#',
  },
  {
    id: 'shopaura',
    number: '03',
    title: 'ShopAura',
    category: 'HEADLESS E-COMMERCE',
    description:
      'High-performance headless e-commerce storefront with instantaneous cart mutations, dynamic inventory indexing, and smooth checkout flow.',
    tech: ['Next.js', 'Tailwind CSS', 'Stripe', 'Redis'],
    githubUrl: 'https://github.com/topics/ecommerce-storefront',
    liveUrl: 'https://github.com/topics/ecommerce-storefront',
  },
  {
    id: 'devlens',
    number: '04',
    title: 'DevLens',
    category: 'DEVELOPER TOOL',
    description:
      'Browser-based API testing client and GraphQL schema visualizer designed for rapid prototyping and mock payload inspection.',
    tech: ['React', 'TypeScript', 'Express', 'Tailwind CSS'],
    githubUrl: 'https://github.com/topics/developer-tools',
    liveUrl: 'https://github.com/topics/developer-tools',
  },
];

interface ProjectDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedProjectId: string | null;
  onSelectProject: (id: string) => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  isOpen,
  onClose,
  selectedProjectId,
  onSelectProject,
}) => {
  // Interactive TaskFlow State
  const [tasks, setTasks] = useState([
    { id: '1', title: 'Implement user authentication with JWT', status: 'completed', priority: 'High' },
    { id: '2', title: 'Design responsive task dashboard layout', status: 'completed', priority: 'Medium' },
    { id: '3', title: 'Connect REST API endpoints to MongoDB', status: 'completed', priority: 'High' },
    { id: '4', title: 'Refactor state management with React hooks', status: 'completed', priority: 'Medium' },
    { id: '5', title: 'Write comprehensive integration tests', status: 'in-progress', priority: 'High' },
    { id: '6', title: 'Optimize client bundle size and code-splitting', status: 'in-progress', priority: 'Low' },
    { id: '7', title: 'Add dark mode theme persistence', status: 'in-progress', priority: 'Medium' },
    { id: '8', title: 'Configure CI/CD deployment pipeline', status: 'in-progress', priority: 'High' },
    { id: '9', title: 'Implement drag-and-drop task reordering', status: 'in-progress', priority: 'Medium' },
    { id: '10', title: 'Set up real-time collaboration with WebSockets', status: 'in-progress', priority: 'High' },
    { id: '11', title: 'Design landing page hero animations', status: 'todo', priority: 'Low' },
    { id: '12', title: 'Prepare documentation and API reference', status: 'todo', priority: 'Medium' },
  ]);

  const [newTaskInput, setNewTaskInput] = useState('');
  const [newPriority, setNewPriority] = useState<'High' | 'Medium' | 'Low'>('Medium');
  const [filterMode, setFilterMode] = useState<'all' | 'in-progress' | 'completed'>('all');

  // Keyboard accessibility: Close on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentProject =
    ALL_PROJECTS.find((p) => p.id === selectedProjectId) || ALL_PROJECTS[0];

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskInput.trim()) return;
    setTasks((prev) => [
      {
        id: Date.now().toString(),
        title: newTaskInput.trim(),
        status: 'in-progress',
        priority: newPriority,
      },
      ...prev,
    ]);
    setNewTaskInput('');
  };

  const toggleTaskStatus = (id: string) => {
    setTasks((prev) =>
      prev.map((t) =>
        t.id === id
          ? { ...t, status: t.status === 'completed' ? 'in-progress' : 'completed' }
          : t
      )
    );
  };

  const deleteTask = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const totalCount = tasks.length;
  const inProgressCount = tasks.filter((t) => t.status === 'in-progress').length;
  const completedCount = tasks.filter((t) => t.status === 'completed').length;

  const filteredTasks = tasks.filter((t) => {
    if (filterMode === 'all') return true;
    return t.status === filterMode;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/70 backdrop-blur-xs font-sans overflow-y-auto">
      <div className="bg-[#FAF8F3] dark:bg-[#101827] border border-[#DEDCD4] dark:border-[#22324A] rounded-2xl max-w-5xl w-full my-6 max-h-[94vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Top Header */}
        <div className="p-4 bg-white dark:bg-[#152136] border-b border-[#DEDCD4] dark:border-[#22324A] flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-7 h-7 rounded bg-[#1764E8] flex items-center justify-center text-white text-xs font-bold">
              {currentProject.title[0]}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-xs uppercase font-bold tracking-widest text-[#1764E8]">
                  LIVE PROJECT WORKSPACE
                </span>
                <span className="text-xs text-[#7C7A73] dark:text-[#8E9BB0]">
                  · {currentProject.title}
                </span>
              </div>
              <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">
                ● Live Running Environment
              </span>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <a
              href={currentProject.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-[#DEDCD4] dark:border-[#22324A] text-xs font-medium text-[#1C1B18] dark:text-white hover:border-[#1764E8] transition-colors"
            >
              <Github className="w-3.5 h-3.5" />
              <span>Source Code</span>
              <ArrowUpRight className="w-3 h-3" />
            </a>
            <button
              onClick={onClose}
              className="p-1.5 rounded-md hover:bg-[#EAE7DC] dark:hover:bg-[#1E2C42] text-[#7C7A73] dark:text-[#8E9BB0] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Project Selector Tabs */}
        <div className="px-6 py-2 bg-[#F6F3EB] dark:bg-[#0B1320] border-b border-[#E8E5DD] dark:border-[#1E2C42] flex items-center space-x-2 overflow-x-auto text-xs no-scrollbar">
          {ALL_PROJECTS.map((p) => (
            <button
              key={p.id}
              onClick={() => onSelectProject(p.id)}
              className={`px-3.5 py-1.5 rounded-full font-medium whitespace-nowrap transition-colors cursor-pointer ${
                currentProject.id === p.id
                  ? 'bg-[#1764E8] text-white shadow-xs'
                  : 'bg-white dark:bg-[#152136] text-[#58554F] dark:text-[#94A3B8] border border-[#DEDCD4] dark:border-[#22324A] hover:border-[#1764E8]'
              }`}
            >
              {p.number} / {p.title}
            </button>
          ))}
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-6 bg-white dark:bg-[#0B1320] text-[#1C1B18] dark:text-[#F3F4F6]">
          {/* Project Details Banner */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#E8E5DD] dark:border-[#1E2C42]">
            <div className="space-y-1">
              <span className="text-xs uppercase font-semibold text-[#1764E8] dark:text-[#4C91FF] tracking-[0.18em] block">
                {currentProject.number} / {currentProject.category}
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#141310] dark:text-white">
                {currentProject.title}
              </h2>
              <p className="text-xs sm:text-sm text-[#58554F] dark:text-[#94A3B8] leading-relaxed max-w-xl">
                {currentProject.description}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <a
                href={currentProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg bg-[#1764E8] hover:bg-[#0F4FC0] text-white text-xs font-semibold flex items-center space-x-1.5 shadow-sm transition-colors"
              >
                <span>Open Project Repository</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Interactive Live Application Simulator */}
          {currentProject.id === 'taskflow' ? (
            <div className="border border-[#DEDCD4] dark:border-[#22324A] rounded-xl overflow-hidden bg-[#FAF8F3] dark:bg-[#101827] shadow-sm">
              {/* App Titlebar */}
              <div className="p-3 bg-white dark:bg-[#152136] border-b border-[#DEDCD4] dark:border-[#22324A] flex items-center justify-between text-xs">
                <div className="flex items-center space-x-2">
                  <div className="flex items-center space-x-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-red-400"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400"></span>
                  </div>
                  <span className="font-mono text-[11px] text-[#7C7A73] dark:text-[#8E9BB0] pl-2 border-l border-[#E8E5DD] dark:border-[#22324A]">
                    taskflow.app/dashboard
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300 font-mono">
                    ONLINE
                  </span>
                  <span className="text-[11px] text-[#7C7A73] dark:text-[#8E9BB0] font-mono">
                    v1.2.0 • Pro
                  </span>
                </div>
              </div>

              {/* Stats Counters */}
              <div className="grid grid-cols-3 gap-3 p-4 bg-[#FAFAF8] dark:bg-[#0E1726] border-b border-[#EBE8E0] dark:border-[#1E2C42]">
                <div className="p-3 bg-white dark:bg-[#152136] rounded-lg border border-[#EBE8E0] dark:border-[#1E2C42]">
                  <span className="text-[11px] text-[#7C7A73] dark:text-[#8E9BB0] block font-medium">
                    Total Tasks
                  </span>
                  <span className="text-xl font-bold text-[#141310] dark:text-white">
                    {totalCount}
                  </span>
                </div>
                <div className="p-3 bg-white dark:bg-[#152136] rounded-lg border border-[#EBE8E0] dark:border-[#1E2C42]">
                  <span className="text-[11px] text-[#7C7A73] dark:text-[#8E9BB0] block font-medium">
                    In Progress
                  </span>
                  <span className="text-xl font-bold text-[#1764E8]">
                    {inProgressCount}
                  </span>
                </div>
                <div className="p-3 bg-white dark:bg-[#152136] rounded-lg border border-[#EBE8E0] dark:border-[#1E2C42]">
                  <span className="text-[11px] text-[#7C7A73] dark:text-[#8E9BB0] block font-medium">
                    Completed
                  </span>
                  <span className="text-xl font-bold text-emerald-500">
                    {completedCount}
                  </span>
                </div>
              </div>

              {/* Filter Tabs & Task Creation Row */}
              <div className="p-4 space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  {/* Status Filters */}
                  <div className="flex items-center space-x-1.5 text-xs">
                    <Filter className="w-3.5 h-3.5 text-[#7C7A73] mr-1" />
                    {(['all', 'in-progress', 'completed'] as const).map((mode) => (
                      <button
                        key={mode}
                        onClick={() => setFilterMode(mode)}
                        className={`px-3 py-1 rounded-md capitalize font-medium transition-colors cursor-pointer ${
                          filterMode === mode
                            ? 'bg-[#1764E8] text-white'
                            : 'bg-white dark:bg-[#152136] text-[#58554F] dark:text-[#94A3B8] border border-[#DEDCD4] dark:border-[#22324A]'
                        }`}
                      >
                        {mode === 'all' ? 'All Tasks' : mode.replace('-', ' ')}
                      </button>
                    ))}
                  </div>

                  {/* Priority selector */}
                  <div className="flex items-center space-x-2 text-xs">
                    <span className="text-[#7C7A73] dark:text-[#8E9BB0]">Priority:</span>
                    {(['High', 'Medium', 'Low'] as const).map((pri) => (
                      <button
                        key={pri}
                        type="button"
                        onClick={() => setNewPriority(pri)}
                        className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors cursor-pointer ${
                          newPriority === pri
                            ? pri === 'High'
                              ? 'bg-red-500 text-white'
                              : pri === 'Medium'
                              ? 'bg-amber-500 text-white'
                              : 'bg-blue-500 text-white'
                            : 'bg-white dark:bg-[#152136] text-[#58554F] dark:text-[#94A3B8] border border-[#DEDCD4] dark:border-[#22324A]'
                        }`}
                      >
                        {pri}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Add Task Form */}
                <form onSubmit={handleAddTask} className="flex items-center space-x-2">
                  <input
                    type="text"
                    value={newTaskInput}
                    onChange={(e) => setNewTaskInput(e.target.value)}
                    placeholder="Type task description and press Add Task..."
                    className="flex-1 bg-white dark:bg-[#0B1320] border border-[#DEDCD4] dark:border-[#22324A] rounded-lg px-3.5 py-2.5 text-xs text-[#1C1B18] dark:text-white focus:outline-none focus:ring-1 focus:ring-[#1764E8]"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 bg-[#1764E8] hover:bg-[#0F4FC0] text-white text-xs font-semibold rounded-lg flex items-center space-x-1.5 transition-colors cursor-pointer shrink-0"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Add Task</span>
                  </button>
                </form>

                {/* Task List */}
                <div className="max-h-72 overflow-y-auto space-y-2 pr-1">
                  {filteredTasks.length === 0 ? (
                    <div className="text-center py-8 text-xs text-[#7C7A73] dark:text-[#8E9BB0]">
                      No tasks found in this view. Add a task above!
                    </div>
                  ) : (
                    filteredTasks.map((task) => (
                      <div
                        key={task.id}
                        onClick={() => toggleTaskStatus(task.id)}
                        className="p-3 bg-white dark:bg-[#152136] border border-[#EBE8E0] dark:border-[#1E2C42] rounded-lg flex items-center justify-between text-xs cursor-pointer hover:border-[#1764E8] transition-colors group"
                      >
                        <div className="flex items-center space-x-3">
                          {task.status === 'completed' ? (
                            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                          ) : (
                            <Circle className="w-4 h-4 text-[#7C7A73] shrink-0" />
                          )}
                          <span
                            className={
                              task.status === 'completed'
                                ? 'line-through text-[#7C7A73] dark:text-[#8E9BB0]'
                                : 'font-medium text-[#141310] dark:text-white'
                            }
                          >
                            {task.title}
                          </span>
                        </div>

                        <div className="flex items-center space-x-2">
                          <span
                            className={`text-[10px] px-2 py-0.5 rounded font-mono font-medium ${
                              task.priority === 'High'
                                ? 'bg-red-50 text-red-600 dark:bg-red-950/40 dark:text-red-300'
                                : task.priority === 'Medium'
                                ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300'
                                : 'bg-blue-50 text-blue-600 dark:bg-blue-950/40 dark:text-blue-300'
                            }`}
                          >
                            {task.priority || 'Normal'}
                          </span>

                          <button
                            onClick={(e) => deleteTask(task.id, e)}
                            className="p-1 text-[#9A9890] hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                            title="Delete task"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* For other projects (Personal Portfolio, ShopAura, DevLens), show deep architecture breakdown & direct links */
            <div className="p-6 rounded-xl bg-[#FAF8F3] dark:bg-[#152136] border border-[#DEDCD4] dark:border-[#22324A] space-y-4">
              <h3 className="text-lg font-serif font-semibold text-[#141310] dark:text-white">
                Project Architecture &amp; System Highlights
              </h3>
              <p className="text-xs sm:text-sm text-[#58554F] dark:text-[#94A3B8] leading-relaxed">
                {currentProject.description}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                {currentProject.tech.map((t, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 text-xs rounded-full bg-white dark:bg-[#0B1320] border border-[#DEDCD4] dark:border-[#22324A] text-[#141310] dark:text-white font-medium"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="pt-4 flex items-center space-x-4">
                <a
                  href={currentProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 px-4 py-2 bg-[#1764E8] text-white text-xs font-semibold rounded-lg hover:bg-[#0F4FC0] transition-colors"
                >
                  <span>Open Live Project</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
