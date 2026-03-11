import { image, Input } from '@heroui/react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import React from 'react'
import { useForm } from 'react-hook-form';
import { FaCommentAlt } from "react-icons/fa";
import { RiLoader2Line } from "react-icons/ri";
import { FaImage } from "react-icons/fa";
import { toast } from 'react-toastify';

export default function CommentCreation({ postId, queryKey }) {

    const form = useForm({
        defaultValues: {
            body: "",
            image: "",
        }
    })
    const query = useQueryClient();
    const { register, handleSubmit, reset } = form;
    const formData = new FormData();





    function createComment() {
        return axios.post(`https://route-posts.routemisr.com/posts/${postId}/comments`, formData, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("userToken")} `
            },
        },
        );
    }

    const { data, isPending, mutate } = useMutation({
        mutationFn: createComment,
        onSuccess: () => {
            query.invalidateQueries({ queryKey: queryKey });
            reset();
            toast.success("comment created sucessfully 👍", {
                position: "top-center",
                autoClose: 2000,
            })


        },
        onError: () => {
            toast.error("can't create this comment", {
                position: "top-center",
                autoClose: 2000,
            })

        },
        onSettled: () => { }
    })

    function handleCreateComment(values) {
        if (!values.body && !values.image[0]) return;

        if (values.body) {
            formData.append("content", values.body)
        }
        if (values.image[0]) {
            formData.append("image", values.image[0])

        }
        mutate();
    }

    return (
        <>
            <div className='w-[90%] mx-auto cursor-pointer my-5'>
                <form onSubmit={handleSubmit(handleCreateComment)}>
                    <Input
                        {...register("body")}
                        labelPlacement="outside"
                        placeholder="Enter Your Comment..."
                        endContent={
                            <button disabled={isPending}
                                type="submit"
                                className='cursor-pointer text-blue-400 disabled:text-gray-500 disabled:cursor-not-allowed'>
                                {isPending ? (
                                    <RiLoader2Line className="animate-spin" />
                                ) : (

                                    <FaCommentAlt />
                                )}
                            </button>


                        }


                        type="text"
                    />

                    <label htmlFor="text">
                        <div className="bg-blue-500 cursor-pointer p-2 w-full my-1 rounded-sm flex justify-center">
                            <FaImage />
                        </div>
                    </label>

                    <input {...register("image")} id="text" type="file" hidden />

                </form>
            </div>
        </>
    )
}
