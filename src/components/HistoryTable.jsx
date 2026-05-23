function HistoryTable({ history }) {

  return (
    <>
      <h5>History</h5>

      <div className="table-responsive">

        <table className="table table-bordered">

          <thead className="table-secondary">
            <tr>
              <th>Task</th>
              <th>Priority</th>
              <th>Completed Date</th>
            </tr>
          </thead>

          <tbody>

            {history.length === 0 ? (

              <tr>
                <td colSpan="3" className="text-center">
                  No History Found
                </td>
              </tr>

            ) : (

              history.map((t) => (

                <tr key={t.id}>

                  <td>{t.task}</td>

                  <td>{t.priority}</td>

                  <td>{t.created_at}</td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>
    </>
  );
}

export default HistoryTable;