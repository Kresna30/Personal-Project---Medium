import { Link } from "react-router";

export function PostRow({ post, number, handleDelete }) {
  return (
    <tr className="hover:bg-gray-50">
      <td className="whitespace-nowrap px-4 py-3">{number}</td>
      <td className="px-4 py-3 font-bold text-gray-900">{post.title}</td>
      <td className="px-4 py-3">
        <img
          src={post.imgUrl}
          alt={post.title}
          className="h-24 w-36 rounded object-cover"
        />
      </td>
      <td className="px-4 py-3">
        <p className="line-clamp-4">{post.content}</p>
      </td>
      <td className="whitespace-nowrap px-4 py-3">{post.categoryId}</td>
      <td className="whitespace-nowrap px-4 py-3">{post.authorId}</td>
      <td className="whitespace-nowrap px-4 py-3">
        <button
          type="button"
          className="hover:underline"
          onClick={() => handleDelete(post.id)}
        >
          Delete Article
        </button>
        <br />
        <br />
        <Link to={`/edit/${post.id}`} className="hover:underline">
          Edit Article
        </Link>{" "}
        <br />
        <br />
        <Link to={`/updateimage/${post.id}`} className="hover:underline">
          Edit Image
        </Link>
      </td>
    </tr>
  );
}
