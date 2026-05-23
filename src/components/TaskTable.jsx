function TaskTable({ tasks, deleteTask, moveToHistory }) {

  return (
    <>
      <h5 className="mt-4">Task List</h5>

      <div className="table-responsive">

        <table className="table table-bordered">

          <thead className="table-dark">
            <tr>
              <th>Task</th>
              <th>Priority</th>
              <th>Due Date</th>
              <th>Date Created</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>

            {tasks.length === 0 ? (

              <tr>
                <td colSpan="5" className="text-center">
                  No Tasks Found
                </td>
              </tr>

            ) : (

              tasks.map((t) => (

                <tr key={t.id}>

                  <td>{t.task}</td>

                  <td>{t.priority}</td>

                  <td>
                    {new Date(t.dueDate).toLocaleDateString()}
                  </td>

                  <td>
                    {new Date(t.created_at).toLocaleString()}
                  </td>

                  <td>

                    <button
                      className="btn btn-warning btn-sm me-1"
                     onClick={(e) => {
  e.currentTarget.disabled = true;
  moveToHistory(t.id);
}}
                    >
                      Move
                    </button>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() => deleteTask(t.id)}
                    >
                      Delete
                    </button>

                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>
    </>
  );
}

export default TaskTable;