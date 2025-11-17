const CompanyTable = ({ companies }) => {
  return (
    <table className="table table-bordered table-striped text-center">
      <thead className="table-dark">
        <tr>
          <th>ID</th>
          <th>Company Name</th>
          <th>Industry</th>
          <th>Location</th>
        </tr>
      </thead>

      <tbody>
        {companies.length > 0 ? (
          companies.map((c) => (
            <tr key={c.id}>
              <td>{c.id}</td>
              <td>{c.name}</td>
              <td>{c.industry}</td>
              <td>{c.location}</td>
            </tr>
          ))
        ) : (
          <tr>
            <td colSpan="4">No companies found</td>
          </tr>
        )}
      </tbody>
    </table>
  );
};

export default CompanyTable;
