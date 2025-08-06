import FetchApi from "../service/api_config";
import Carousel from "react-bootstrap/Carousel";

export default function Posts() {
  const { data, loading, error } = FetchApi("posts?populate=media");

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div style={{ width: "900px", margin: "0 auto" }}>
      <Carousel fade>
        {data.map(({ id, title, description, media }) => (
          <Carousel.Item key={id}>
            <img src={`http://localhost:1337${media.url}`} alt={title} style={{ height: "800px", width: "900px" }} />
            <Carousel.Caption>
              <h3>{title}</h3>
              <p>{description}</p>
            </Carousel.Caption>
          </Carousel.Item>
        ))}
      </Carousel>
    </div>
  );
}
