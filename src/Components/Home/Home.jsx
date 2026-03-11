import axios from 'axios'
import React, { useEffect, useState } from 'react'
import PostCard from '../PostCard/PostCard';
import { TailSpin } from 'react-loader-spinner';
import Loader from '../Loader/Loader';
import { useQuery } from '@tanstack/react-query';
import { Helmet } from "react-helmet";

import PostCreation from '../PostCreation/PostCreation';
export default function Home() {
  //  const [AllPosts,setallPosts] = useState(null)
  //  const [isLoading, setisLoading] = useState(true)
  //  const [isError, setisError] = useState(false)


  function getAllPosts() {
    return axios.get(`https://route-posts.routemisr.com/posts`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("userToken")} `,

      },
      params: { sort: "-createdAt" }

    });
  }

  const { isLoading, data, error, isError, isFetching } = useQuery({
    queryKey: ["getAllPosts"],
    queryFn: getAllPosts,
  })



  // }
  // )
  // .then((res)=>{
  //   console.log(res.data.data.posts);
  //   setallPosts(res.data.data.posts)


  // }
  // )
  // .catch((err)=>{
  //   console.log(err);
  //   setisError(true)

  // })
  // .finally(()=>{
  // setisLoading(false)
  // })


  // useEffect(()=>{
  // getAllPosts()
  // },[])

  if (isLoading) {
    return (
      <Loader />
    )
  }

  if (isError) {
    return <h1>{error.message}</h1>
  }

  return (

    <>
      <Helmet>
        <title>Home Page</title>
      </Helmet>
      <PostCreation />
      {data?.data.data.posts?.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </>
  );

}