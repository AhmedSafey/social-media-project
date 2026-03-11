import React from 'react'
import { useParams } from 'react-router-dom'
import { useQuery } from '@tanstack/react-query'
import Loader from '../Loader/Loader'
import axios from 'axios'
import PostCard from '../PostCard/PostCard'

export default function PostDetails() {
  const { id } = useParams()
  function getPostDetails() {
    return axios.get(`https://route-posts.routemisr.com/posts/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("userToken")} `,
      },
    })
  }

  const { isLoading, data, error, isError, isFetching } = useQuery({
    queryKey: ["getPostDetails", id],
    queryFn: getPostDetails,
  })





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

      <PostCard post={data?.data.data.post} isPostDetails={true} />

    </>
  );

}