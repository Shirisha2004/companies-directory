import { useEffect, useState } from "react";
import { getCompanies } from "../services/api";
import Filters from "../components/Filters";
import CompanyTable from "../components/CompanyTable";

const CompaniesPage = () => {
  const [companies, setCompanies] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [industry, setIndustry] = useState("");
  const [location, setLocation] = useState("");

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const data = await getCompanies();
      setCompanies(data);
      setFiltered(data);
    } catch (err) {
      setError("Failed to load company data");
    } finally {
      setLoading(false);
    }
  };

  // FILTERING LOGIC
  useEffect(() => {
    let result = companies;

    if (search) {
      result = result.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (industry) {
      result = result.filter((c) => c.industry === industry);
    }

    if (location) {
      result = result.filter((c) => c.location === location);
    }

    setFiltered(result);
  }, [search, industry, location]);

  if (loading) return <p className="text-center mt-4">Loading...</p>;
  if (error) return <p className="text-danger text-center mt-4">{error}</p>;

  return (
    <div className="container mt-4">
      <h2 className="fw-bold mb-4">Companies Directory</h2>

      <Filters
        search={search}
        setSearch={setSearch}
        industry={industry}
        setIndustry={setIndustry}
        location={location}
        setLocation={setLocation}
      />

      <CompanyTable companies={filtered} />
    </div>
  );
};

export default CompaniesPage;
