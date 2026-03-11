import {
  Card, CardHeader, CardBody, CardFooter, Divider, Image, Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownSection,
  DropdownItem,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
} from "@heroui/react";
const PLACE_HOLDER_IMAGE = "https://avatars.githubusercontent.com/u/86160567?s=200&v=4";
import { Link, Navigate, useNavigate } from "react-router-dom";
import Comment from "../Comment/Comment";
import { QueryClient, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import CommentCreation from './../CommentCreation/CommentCreation';
import { HiDotsVertical } from "react-icons/hi";
import { FaRegTrashCan } from "react-icons/fa6";
import { FaPen } from "react-icons/fa";
import { useContext, useRef, useState } from "react";
import { AuthContext } from "../../Context/AuthContext";
import { toast } from "react-toastify";
import { CiImageOn } from "react-icons/ci";
import { IoIosCloseCircle } from "react-icons/io";







export default function PostCard({ post, isPostDetails = false }) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const { createdAt, body, image, user, topComment, id } = post
  const { name, photo } = user
  const myTopComment = topComment
  const { userId: loggedUserId } = useContext(AuthContext)
  const userId = user._id
  const query = useQueryClient()
  const navigate = useNavigate()
  const [isUploaded, setisUploaded] = useState(false)
  const textInput = useRef(null);
  const imageInput = useRef(null);

  function getPostComments() {
    return axios.get(`https://route-posts.routemisr.com/posts/${id}/comments`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("userToken")} `,
      },
    })
  }


  const { data, isLoading, error, isError, isFetching } = useQuery({
    queryKey: ["getPostComments"],
    queryFn: getPostComments,
    enabled: isPostDetails,

  })

  function deleteMyPost() {
    axios.delete(`https://route-posts.routemisr.com/posts/${id}`, {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("userToken")} `,
      },
    }
    )
  }

  const { isPending, mutate } = useMutation({
    mutationFn: deleteMyPost,
    onSuccess: () => {
      query.invalidateQueries({ queryKey: ["getAllPosts"] })
      toast.success("post deleted sucessfully 👍", {
        position: "top-center",
        autoClose: 2000,
      }),
        navigate("/")

    },
    onError: () => {
      toast.error("can't deleted post right now", {
        position: "top-center",
        autoClose: 2000,
      })

    },
    onSettled: () => {


    }
  })

  function prepareData() {
    const formData = new FormData()
    if (textInput.current.value) {
      formData.append("body", textInput.current.value)
    }
    if (imageInput.current.files[0]) {
      formData.append("image", imageInput.current.files[0])
    }

    return formData
  }

  function handleRemoveImage() {
    setisUploaded(false);
    imageInput.current.value = ""
  }
  function handleImagePreview(e) {

    const path = URL.createObjectURL(e.target.files[0])
    setisUploaded(path)
  }
  function UpdatePost() {
    return axios.put(`https://route-posts.routemisr.com/posts/${id}`, prepareData(), {
      headers: { Authorization: `Bearer ${localStorage.getItem("userToken")}` },
    }
    )
  }
  const { data: data2, isPending: isPending2, mutate: mutate2 } = useMutation({
    mutationFn: UpdatePost,
    onSuccess: () => {
      console.log("post updated sucessfully");
      setisUploaded(null)

      query.invalidateQueries({ queryKey: ["getAllPosts"] })
      query.invalidateQueries({ queryKey: ["getPostDetails"] })
      toast.success("post updated sucessfully 👍", {
        position: "top-center",
        autoClose: 2000,
      })




    },
    onError: () => {
      toast.error("can't update this post", {
        position: "top-center",
        autoClose: 2000,
      })
    }

  })

  if (!body && !image) return

  return (
    <Card className="max-w-125 mx-auto mb-5">
      <CardHeader className="flex justify-between gap-3">
        <div className="flex gap-3">
          <img
            alt="heroui logo"
            height={40}
            radius="sm"
            src={photo}
            width={40}
            onError={(e) => { e.target.src = PLACE_HOLDER_IMAGE }}
          />
          <div className="flex flex-col">
            <p className="text-md">{name}</p>
            <p className="text-small text-default-500">{createdAt}</p>
          </div>
        </div>
        {loggedUserId === userId &&
          <Dropdown>
            <DropdownTrigger>

              <HiDotsVertical className="cursor-pointer" />
            </DropdownTrigger>
            <DropdownMenu aria-label="Static Actions">

              <DropdownItem key="edit" onClick={onOpen}>
                <div className="flex justify-between cursor-pointer" >
                  Edit
                  <FaPen />

                </div>



              </DropdownItem>


              <DropdownItem key="delete" className="text-danger" color="danger">
                <div className="flex justify-between" onClick={mutate}>
                  Delete
                  <FaRegTrashCan />
                </div>


              </DropdownItem>
            </DropdownMenu>
          </Dropdown>
        }



      </CardHeader>
      <Divider />
      <CardBody>
        {body && <p className="mb-2">{body}</p>}
        {image && <img src={image} alt={body} />}
      </CardBody>
      <Divider />
      <CardFooter className="w-full flex justify-between">
        <div className="cursor-pointer">👍Like</div>
        <div className="cursor-pointer"><Link to={`/postdetails/${id}`}>💬Comment</Link></div>
        <div className="cursor-pointer">↗️Share</div>

      </CardFooter>
      <CommentCreation postId={id} queryKey={isPostDetails ? ["getPostComments"] : ["getAllPosts"]} />

      {isPostDetails === false && myTopComment && (<Comment comment={myTopComment} />

      )}
      {isPostDetails && data?.data.data.comments.map((currentComment) => <Comment key={currentComment._id} comment={currentComment} />
      )}
      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Update Your Post</ModalHeader>
              <ModalBody>
                <textarea ref={textInput} className='bg-slate-500 w-full p-2 rounded-sm' placeholder="Update Your Post">


                </textarea>
                {isUploaded &&
                  <div className="relative">

                    <img

                      alt="Card background"
                      className="object-cover rounded-xl"
                      src={isUploaded}

                    />
                    <IoIosCloseCircle onClick={handleRemoveImage} className="absolute top-2.5 inset-e-2.5 cursor-pointer size-7" />
                  </div>
                }


              </ModalBody>
              <ModalFooter className="flex items-center">
                <label >
                  <CiImageOn className="size-7 text-green-400 cursor-pointer" />
                  <input type="file" hidden ref={imageInput} onChange={handleImagePreview} />
                </label>



                <Button color="danger" variant="light" onPress={onClose}>
                  Close
                </Button>
                <button className="cursor-pointer" color="primary" onClick={function () {
                  onClose()
                  mutate2()

                }}
                >
                  Update
                </button>

              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>
    </Card>



  );
}
