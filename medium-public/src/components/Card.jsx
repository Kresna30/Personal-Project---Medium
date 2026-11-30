import { Link } from "react-router";

export function Card({ post }) {
  return (
    <article className="flex flex-col">
      <img
        src={post.imgUrl}
        alt={post.title}
        className="mb-4 h-56 w-full object-cover"
      />

      <h3 className="mb-2 text-lg font-bold leading-snug hover:underline color-blue hover:text-blue-800">
        <Link to={`/detail/${post.id}`}>{post.title}</Link>
      </h3>

      <p className="mb-4 line-clamp-4 text-xs text-gray-700">{post.content}</p>
    </article>
  );
}
