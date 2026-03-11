import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import * as zod from "zod"
import { Spinner } from "@heroui/spinner";



const schema = zod.object({
  name: zod
    .string()
    .min(3, "min length is 3 characters")
    .max(10, "max length is 10 characters")
    .nonempty("name is required"),

  email: zod.email("invalid email")
    .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "must be valid email")
    .nonempty("email is required"),

  password: zod.string()
    .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "password must contains at least 1 special character, 1 number, 1 capital character, 1 small character & min length is 8 character")
    .nonempty("password is required"),

  rePassword: zod.string().nonempty("password is required"),
  dateOfBirth: zod.string().refine((data) => {
    const userDate = new Date(data);
    const currentDate = new Date();

    if (currentDate.getFullYear() - userDate.getFullYear() >= 10) {
      return true;
    }
    else {
      return false;
    }

  }, "invalid date..."),
  gender: zod.enum(["male", "female"]),
}).refine((object) => {
  if (object.password == object.rePassword) {
    return true
  }
  else {
    return false
  }
}, {
  error: "password & confirmation password are not matched!",
  path: ["rePassword"]
})

export default function Register() {
  const navigate = useNavigate()

  const [apiError, setapiError] = useState(null)

  const [isLoading, setisLoading] = useState(false)

  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",

    },
    resolver: zodResolver(schema),
    mode: "onChange"
  });



  const { register, handleSubmit, setError, getValues, watch, formState } = form;

  function handleRegister(values) {
    console.log(values);
    setisLoading(true)
    axios
      .post(`https://route-posts.routemisr.com/users/signup`, values)
      .then((res) => {
        console.log(res);
        if (res.data.message === "account created") {
          navigate("/login")
          setisLoading(false)
        }
      })
      .catch((err) => {
        setapiError(err.response.data.errors)
        console.log(err.response.data.errors)
        setisLoading(false)
      });


  }




  return (<>
    <div className='text-center'>
      <h1 className='text-5xl font-bold'>Register Now</h1>
      {apiError &&
        <p className='bg-red-300 text-red-700 font-bold p-2 m-5 w-[40%] mx-auto'>{apiError}</p>
      }

    </div>


    <form onSubmit={(handleSubmit(handleRegister))}
      className="max-w-md mx-auto my-7">
      <div className="relative z-0 w-full mb-5 group">

        <input {...register("name")} type="text" id="text" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
        <label htmlFor="text" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter Your Name</label>
        {formState.errors.name && formState.touchedFields.name && (
          <p className="bg-red-300 text-red-700 p-1 font-bold w-full">{formState.errors.name?.message}</p>)}
      </div>

      <div className="relative z-0 w-full mb-5 group">
        <input
          {...register("email")}
          type="email" id="email" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
        <label htmlFor="email" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter Your Email </label>
        {formState.errors.email && formState.touchedFields.email && (
          <p className="bg-red-300 text-red-700 p-1 font-bold w-full">{formState.errors.email?.message}</p>)}
      </div>
      <div className="relative z-0 w-full mb-5 group">
        <input {...register("password")}
          type="password" id="password" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
        <label htmlFor="password" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter Your Password </label>
        {formState.errors.password && formState.touchedFields.password && (
          <p className="bg-red-300 text-red-700 p-1 font-bold w-full">{formState.errors.password?.message}</p>)}
      </div>
      <div className="relative z-0 w-full mb-5 group">
        <input {...register("rePassword")}
          type="password" id="password" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
        <label htmlFor="password" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Confirm Your Password </label>
        {formState.errors.rePassword && formState.touchedFields.rePassword && (
          <p className="bg-red-300 text-red-700 p-1 font-bold w-full">{formState.errors.rePassword?.message}</p>)}
      </div>
      <div className="relative z-0 w-full mb-5 group">
        <input {...register("dateOfBirth")}
          type="date" id="date" className="block py-2.5 px-0 w-full text-sm text-heading bg-transparent border-0 border-b-2 border-default-medium appearance-none focus:outline-none focus:ring-0 focus:border-brand peer" placeholder=" " />
        <label htmlFor="date" className="absolute text-sm text-body duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:start-0 peer-focus:text-fg-brand peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 rtl:peer-focus:translate-x-1/4 rtl:peer-focus:left-auto">Enter Your Birthday </label>
        {formState.errors.dateOfBirth && formState.touchedFields.dateOfBirth && (
          <p className="bg-red-300 text-red-700 p-1 font-bold w-full">{formState.errors.dateOfBirth?.message}</p>)}
      </div>

      <div className='flex gap-4'>
        <div className="flex items-center mb-4">

          <input {...register("gender")}
            id="male" type="radio" defaultValue="male" className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none" />
          <label htmlFor="male" className="select-none ms-2 text-sm font-medium text-heading">Male</label>

        </div>
        <div className=" mb-4">
          <input {...register("gender")}
            id="female" type="radio" defaultValue="female" className="w-4 h-4 text-neutral-primary border-default-medium bg-neutral-secondary-medium rounded-full checked:border-brand focus:ring-2 focus:outline-none focus:ring-brand-subtle border border-default appearance-none" />
          <label htmlFor="female" className="select-none ms-2 text-sm font-medium text-heading">Female</label>
          {formState.errors.gender && formState.touchedFields.gender && (
            <p className="bg-red-300 text-red-700 p-1 my-5 font-bold w-full">{formState.errors.gender?.message}</p>)}
        </div>

      </div>
      {formState.errors.gender && formState.touchedFields.gender && (
        <p className="bg-red-300 text-red-700 p-1 my-5 font-bold w-full">{formState.errors.gender?.message}</p>)}

      <button disabled={isLoading} type="submit" className="text-white disabled:bg-blue-300 disabled:cursor-not-allowed bg-blue-500 rounded-lg cursor-pointer hover:bg-blue-600 w-full box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">
        {isLoading ? <div className="flex items-center justify-center gap-2">Loading <Spinner size="sm" /></div> : "Register"}</button>




    </form>



  </>
  )

}
