function App() {
  const tasks = [
    { id: 1, text: "Study", completed: true },
    { id: 2, text: "Exercise", completed: false }
  ];

  if (tasks.length === 0) {
    return <p>No tasks for today!</p>;
  }

  const allDone = tasks.every(task => task.completed);

  return (
    <div>
      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            {task.text} - {task.completed ? "Done" : "Not done"}
          </li>
        ))}
      </ul>

      {allDone && <p>Keep up the good work!</p>}
    </div>
  );
}