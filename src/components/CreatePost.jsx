import { useContext,useRef } from "react";
import { PostList } from "../store/post-list-store";

function CreatePost() {
 const {addPost} = useContext(PostList);
  const userId=useRef();
  const title=useRef();
  const content=useRef();
  const reactions=useRef();
  const hashtags=useRef();
  const submitHandler=(event)=>{
    event.preventDefault();
    const enteredUserId=userId.current.value;
    const enteredTitle=title.current.value;
    const enteredContent=content.current.value;
    const enteredReactions=reactions.current.value;
    const enteredHashtags=hashtags.current.value.split(" ");
   
    addPost(enteredUserId,enteredTitle,enteredContent,enteredReactions,enteredHashtags);
    userId.current.value="";
    title.current.value="";
    content.current.value="";
    reactions.current.value="";
    hashtags.current.value="";
    alert("Post created successfully");
  }   
  return (
    <form className="create-post-form" onSubmit={submitHandler}>
      <div className="mb-3">
        <label htmlFor="userId" className="form-label">
          User ID
        </label>
        <input
          type="text"
          className="form-control"
          ref={userId}
          
          id="userId"
          placeholder="Your user id..."
         
        />
        
      </div>
      <div className="mb-3">
        <label htmlFor="title" className="form-label">
          Post Title
        </label>
        <input
          type="text"
          className="form-control"
          ref={title}
          id="title"
          placeholder="How are you feeling today?"
         
        />
        
      </div>
      <div className="mb-3">
        <label htmlFor="content" className="form-label">
          Post content
        </label>
        <textarea
          type="text"
          ref={content}
          className="form-control"
          rows="4"
          id="content"
          placeholder="Tell us more about it..."
         
        />  
      </div>
       <div className="mb-3">
        <label htmlFor="reactions" className="form-label">
          Reactions
        </label>
        <input
          type="text"
          ref={reactions}
          className="form-control"
          id="reactions"
          placeholder="How many people reacted to your post?"
         
        />
        
      </div>
       <div className="mb-3">
        <label htmlFor="hashtags" className="form-label">
          Hash tags
        </label>
        <input
          type="text"
          className="form-control"
          ref={hashtags}
          id="hashtags"
          placeholder="Enter hash tags separated by spaces"
        />
        
      </div>


      


      <button type="submit" className="btn btn-primary">
        Post
      </button>
    </form>
  );
}

export default CreatePost;
