import React, { useRef, useState } from 'react'
import {
  Avatar,
  Modal,
  ModalContent,
  ModalHeader,
  ModalBody,
  ModalFooter,
  Button,
  useDisclosure,
  Card,
  CardHeader,
  CardBody
} from '@heroui/react'
import { IoIosCloseCircle } from "react-icons/io";
import { CiImageOn } from "react-icons/ci";
import { useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { toast } from 'react-toastify';




export default function PostCreation() {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const [isUploaded, setisUploaded] = useState(false)
  const textInput = useRef(null);
  const imageInput = useRef(null);
  const query = useQueryClient();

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
  function createPost() {
    return axios.post(`https://route-posts.routemisr.com/posts`, prepareData(), {
      headers: { Authorization: `Bearer ${localStorage.getItem("userToken")}` },
    }
    )
  }
  const { data, isPending, mutate } = useMutation({
    mutationFn: createPost,
    onSuccess: () => {
      console.log("post created");
      setisUploaded(null)

      query.invalidateQueries({ queryKey: ["getAllPosts"] })
      toast.success("post created sucessfully 👍", {
        position: "top-center",
        autoClose: 2000,
      })




    },
    onError: () => {
      toast.error("can't create this post", {
        position: "top-center",
        autoClose: 2000,
      })
    }

  })
  function handleRemoveImage() {
    setisUploaded(false);
    imageInput.current.value = ""
  }
  function handleImagePreview(e) {

    const path = URL.createObjectURL(e.target.files[0])
    setisUploaded(path)
  }
  return (
    <>
      <div className="max-w-125 mx-auto mb-6 p-2 rounnded-sm bg-slate-100">

        <div className="flex gap-2">
          <Avatar isBordered
            size="md"
            src="https://i.pravatar.cc/150?u=a04258114e29026302d"
          />
          <input onClick={onOpen} type="text" className="w-full bg-slate-300 rounded-full" placeholder=" What's in Your Mind...!" />
        </div>

      </div>

      <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
        <ModalContent>
          {(onClose) => (
            <>
              <ModalHeader className="flex flex-col gap-1">Create Your Post</ModalHeader>
              <ModalBody>
                <textarea ref={textInput} className='bg-slate-500 w-full p-2 rounded-sm' placeholder="Create Your Post">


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
                  mutate()

                }}
                >
                  Create
                </button>

              </ModalFooter>
            </>
          )}
        </ModalContent>
      </Modal>


    </>

  )
}
