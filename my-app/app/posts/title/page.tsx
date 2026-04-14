export default function ShowArticle({params} ) {
  console.log("this is:" + params.title);
  return (
    <div>
      <h1>This is the article page.</h1>
      <p>{params.title}</p>
    </div>
  );
}
