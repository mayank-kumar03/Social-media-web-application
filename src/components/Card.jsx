import { useContext } from "react";
import { AiFillDelete } from "react-icons/ai";
import { PostList } from "../store/post-list-store";

function Card({ post }) {

 const{deletePost}=useContext(PostList)
      return (
      <div className="card post-card" style={{ width: "30rem" }}>
 
  <div className="card-body">
    <h5 className="card-title">{post.title}
      <span style={{ float: "right", cursor: "pointer" }}
      onClick={()=>deletePost(post.id)} >
    <AiFillDelete/>
    </span>
    </h5>
    <p className="card-text">{post.content}</p>
  {post.tags.map((tag, index) => (
  <span key={index} className="badge bg-primary m-1">
    {tag}
  </span>
))}
  <div className="alert alert-primary mt-2" role="alert">
  Reactions: Like {post.reactions.like} | Love {post.reactions.love} | Dislike {post.reactions.dislike}
</div>
  </div>
</div>
);

      }
      export default Card;