import React, { useEffect, useState } from "react";

function Articles() {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch("http://localhost:1337/api/articals")
      .then((res) => res.json())
      .then((data) => {
        setArticles(data.data);
      })
      .catch((err) => console.error(err));
  }, []);

  return (
    <div>
      <h1>Articles</h1>
      {articles.length === 0 && <p>Loading...</p>}
      <ul>
        {articles.map(({ id, title, content }) => (
          <li key={id}>
            <h2>{title || "No title"}</h2>
            <p>{content?.[0]?.children?.[0]?.text || "No content"}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Articles;
