import FetchApi from "../service/api_config";

const Nav = () => {
  const { data, loading, error } = FetchApi("nav?populate=logo");

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  const imageUrl = `http://localhost:1337${data.logo?.url}`;

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        padding: "10px",
        gap: "40px",
        borderBottom: "1px solid #ccc",
      }}
    >
      <img
        src={imageUrl}
        alt="Logo"
        width={50}
        style={{ borderRadius: "50%" }}
      />
      <h3 style={{ color: "#eee" }}>{data.title}</h3>
    </div>
  );
};

export default Nav;
