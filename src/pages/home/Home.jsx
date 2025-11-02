import './Home.css'
import { useEffect, useState } from "react";
import reactLogo from "../../assets/react.svg"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faMessage, faThumbsUp, faComment } from "@fortawesome/free-regular-svg-icons";

function Home() {

  const [data, setData] = useState([])
  const [count, setCount] = useState(5)
  
  useEffect(() => {
    (async () => {
      let temp = [];
      let i = 1
      while (i <= count) {
        await fetch(`https://jsonplaceholder.typicode.com/posts/${i}`)
          .then(response => response.json())
          .then(json => {temp = [...temp, json]})
          .catch((err) => console.log(err))
        console.log(count);
        
        i++;
      }
      setData([...temp])
    })()
  }, [count])

  const loadMorePosts = () => {
    if (count < 100) setCount(count+5)
  }
  
  if (data) console.log(data)
  return (
  <>
    <div className="header">
      <h1 className="logo">FacePage</h1>
      {/* Adding a search bar for posts and users */}
      <img src={reactLogo} alt="User Image" className="user-img" /> 
    </div>

    <div className="main">
      <div className="side-bar">
        <div className="user-part">
          <img src={reactLogo} alt="" className="user-img" />
          <p className="user-name">User Name</p>
        </div>
        <div className="nav-bar">
          <div className="nav-item posts-nav">
            <FontAwesomeIcon icon={faEnvelope}  />
            <p>Posts</p>
          </div>
          <div className="nav-item messages-nav">
            <FontAwesomeIcon icon={faMessage} />
            <p>Messages</p>
          </div>
        </div>
        
      </div>

      <div className="posts">
        {
          data.map( (post) => {
            return (
              <div className="post" key={post.id}>
                <div className="info-section">
                  <img src={reactLogo} alt="" className="user-img" />
                  <div className="info">
                    <p className="user-name">{post.userId} : {post.id}</p>
                    <div className="date">YYYY/MM/DD HH:MM</div>
                  </div>
                </div>
                <div className="body">
                  <h3 className="title">{post.title}</h3>
                  <p className="body">{post.body}</p>
                </div>
                <div className="img">
                  <img src="img.jpeg" alt="" />
                </div>
                <div className="actions">
                  <button className="like">
                    <FontAwesomeIcon icon={faThumbsUp}/>
                    <span>Like</span>
                    </button>
                  <button className="comment">
                    <FontAwesomeIcon icon={faComment}/>
                    <span>Comment</span>
                    </button>
                </div>
              </div>

            )
          } )
        }

      <div className="load-more">
        <button onClick={loadMorePosts}>Load More ...</button>
      </div>
      </div>

    </div>

  </>
  )
}

export default Home



