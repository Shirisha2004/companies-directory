const Filters = ({
  search,
  setSearch,
  industry,
  setIndustry,
  location,
  setLocation,
}) => {
  return (
    <div className="row g-3 mb-4">

      <div className="col-md-4">
        <input
          type="text"
          placeholder="Search by name"
          className="form-control"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="col-md-4">
        <select
          className="form-select"
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
        >
          <option value="">All Industries</option>
          <option value="Tech">Tech</option>
          <option value="Finance">Finance</option>
          <option value="Retail">Retail</option>
        </select>
      </div>

      <div className="col-md-4">
        <select
          className="form-select"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        >
          <option value="">All Locations</option>
          <option value="India">India</option>
          <option value="USA">USA</option>
          <option value="UK">UK</option>
          <option value="Canada">Canada</option>
          <option value="Germany">Germany</option>
        </select>
      </div>
    </div>
  );
};

export default Filters;
