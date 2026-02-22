export default async function Posts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts")
  const posts = await res.json()

  return (
    <>
      <h1>This is the Posts page</h1>
      {posts.map(post => (
        <li key={post.id}>{post.title}</li>
      ))}
    </>
  )
}