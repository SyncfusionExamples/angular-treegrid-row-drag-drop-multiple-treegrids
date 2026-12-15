export const dragData: object[] = [
  {
    taskID: 1,
    taskName: 'Planning',
    startDate: new Date('2025-02-04'),
    subtasks: [
      {
        taskID: 2,
        taskName: 'Plan timeline',
        startDate: new Date('2025-02-04'),
      },
      {
        taskID: 3,
        taskName: 'Plan budget',
        startDate: new Date('2025-02-05'),
      },
      {
        taskID: 4,
        taskName: 'Allocate resources',
        startDate: new Date('2025-02-06'),
      },
    ],
  },
  {
    taskID: 5,
    taskName: 'Design',
    startDate: new Date('2025-02-10'),
    subtasks: [
      {
        taskID: 6,
        taskName: 'Software specification',
        startDate: new Date('2025-02-10'),
      },
      {
        taskID: 7,
        taskName: 'Design documentation',
        startDate: new Date('2025-02-12'),
      },
      {
        taskID: 8,
        taskName: 'Design complete',
        startDate: new Date('2025-02-14'),
      },
    ],
  },
];
