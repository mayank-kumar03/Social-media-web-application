import { useReducer } from "react";
import {createContext,useState,useEffect} from "react";
export const PostList=createContext({
      postList:[],
      addPost:()=>{},
      deletePost:()=>{},
      loading:false,

});
const PostListProvider=({children})=>{
      
      const addPost=(enteredUserId,enteredTitle,enteredContent,enteredReactions,enteredHashtags)=>{
            console.log(enteredUserId,enteredTitle,enteredContent,enteredReactions,enteredHashtags);
            const newPost={
                  id:Math.random().toString(),
                  title:enteredTitle,
                  content:enteredContent,
                 
                 
                  reactions:{like:0,love:0,dislike:0},
                  userId:enteredUserId,
                  tags:enteredHashtags
            };
            dispatchpostList({type:'ADD_POST',payload:newPost});
           
      }
const addInitialPosts=(posts )=>{
            
            dispatchpostList({type:'ADD_Intial_POST',payload:{
posts,
            }});
           
      }
      const deletePost=(postId)=>{
            dispatchpostList({type:'DELETE_POST',payload:postId});
           
      }

      const [loading, setLoading] = useState(false);
      useEffect(() => {
            setLoading(true);
            const controller = new AbortController();
            const signal = controller.signal;
            
                  fetch('https://dummyjson.com/posts',{signal})
                        .then(res => res.json())
                        .then(data => {
                              addInitialPosts(data.posts);
                        })
                        .catch(err => console.log(err))
                        .finally(() => {
                              setLoading(false);
                        });


                        return ()=>{
                              controller.abort();

                        };
            } ,[]);
      const postListReducer=(state,action)=>{
            switch(action.type){
                  case 'DELETE_POST':
                        return state.filter(post=>post.id!==action.payload);
                  case 'ADD_POST':
                        return [action.payload,...state];
                  case 'ADD_Intial_POST':
                        return [...action.payload.posts,...state];
                  default:
                        return state;
            }

      }
      const [postList,dispatchpostList]=useReducer(postListReducer,[]);
      return(
            <PostList.Provider value={{
                  postList,
                  addPost,
                  deletePost,
                  loading,
            }}>
                  {children}

            </PostList.Provider>
      )
}
const DEFAULT_POSTS=[
      {
            id:"p1",
            title:"My first post",
            content:"This is my first post",
           
            reactions:{like:0,love:0,dislike:0},
            userId:"u1",
            tags:['news','events']
      
      },
      {
            id:"p2",
            title:"My second post",
            content:"This is my second post",
           
            reactions:{like:0,love:0,dislike:0},
            userId:"u2",
            tags:['news','events']        
      },




];
export default PostListProvider;