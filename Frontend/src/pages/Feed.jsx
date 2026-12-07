import { useState, useEffect } from "react"
import axios from "axios"

const Feed = () => {

    const [posts, setPosts] = useState([
        {
            _id: "1",
            image: "https://images.unsplash.com/photo-1620405959457-b2411a30cd78?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
            caption:"Please wait the posts are loading..."
        }
    ])

    useEffect(()=>{
        //axios.get() --> tells that we are going to call an API and the method of this API is GET
        axios.get(`${import.meta.env.VITE_API_URL}/posts`)
        .then((res)=>{
            setPosts(res.data.posts)
        })
    },[])

  return (
    <section className="feed-section">
        <h1>Your Posts💚</h1>

        {
            posts.length >0 ? (
                posts.map( ( post ) =>(
                    <div key={post._id} className="post-card">
                        <img src={post.image} alt={post.caption}/>
                        <p>{post.caption}</p>
                    </div>
                ))
            ) : (
                <h1>No posts available</h1>
            )
        }
        
    </section>
  )
}

export default Feed
