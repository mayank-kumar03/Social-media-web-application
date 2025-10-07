import Card from "./Card";
import { useContext } from "react";
import {PostList as postListData} from "../store/post-list-store";
import Welcome from "./Welcome";
import LoadingSpinner from "../components/LoadingSpinner";




function  PostList(){
      const { postList,loading } = useContext(postListData);
      
     

// const[fetchedData,setFetchedData]=useState(false);
//       if(!fetchedData){
//             fetch('https://dummyjson.com/posts')
//             .then(res=>res.json())  
//             .then(data=>{
//                   addInitialPosts(data.posts);
//                   setFetchedData(true);
//             }
//             )
//             .catch(err=>console.log(err));
//       }



      const handleGetStarted=()=>{
            fetch('https://dummyjson.com/posts')
  .then(res => res.json())
  .then(data => {
    console.log(data.posts);
    addInitialPosts(data.posts);
  })
  .catch(err => console.error('Error fetching posts:', err));
                 
      }     
      return <>
      {loading && <LoadingSpinner/>}
      {!loading && postList.length === 0 && <Welcome handleGetStarted={handleGetStarted}/>}
      {!loading && postList.map((post)=><Card key={post.id} post={post}/>)}

      

      </>


}
export default PostList;