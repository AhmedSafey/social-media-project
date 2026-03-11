import { zodResolver } from '@hookform/resolvers/zod'
import axios from 'axios'
import { useContext, useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import * as zod from "zod"
import { AuthContext } from '../../Context/AuthContext'
import { Spinner } from "@heroui/spinner";







const schema = zod.object({

  email: zod.email("invalid email")
    .regex(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/, "must be valid email")
    .nonempty("email is required"),

  password: zod.string()
    .regex(/^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,}$/, "password must contains at least 1 special character, 1 number, 1 capital character, 1 small character & min length is 8 character")
    .nonempty("password is required"),


})

export default function Login() {
  const navigate = useNavigate()

  const [apiError, setapiError] = useState(null)

  const [isLoading, setisLoading] = useState(false)

  const { userLogin, setuserLogin } = useContext(AuthContext)

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",

    },
    resolver: zodResolver(schema),
    mode: "onChange"
  });



  const { register, handleSubmit, setError, getValues, watch, formState } = form;

  function handleLogin(values) {
    console.log(values);
    setisLoading(true)
    axios
      .post(`https://route-posts.routemisr.com/users/signin`, values)
      .then((res) => {

        if (res.data.message === "signed in successfully") {
          console.log(res.data.data.token);
          navigate("/")
          localStorage.setItem("userToken", res.data.data.token)
          setuserLogin(res.data.data.token)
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
      <h1 className='text-5xl font-bold'>Login Now</h1>
      {apiError &&
        <p className='bg-red-300 text-red-700 font-bold p-2 m-5 w-[40%] mx-auto'>{apiError}</p>
      }

    </div>


    <form onSubmit={(handleSubmit(handleLogin))}
      className="max-w-md mx-auto my-7">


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



      <button disabled={isLoading} type="submit" className="text-white disabled:bg-blue-300 disabled:cursor-not-allowed bg-blue-500 rounded-lg cursor-pointer hover:bg-blue-600 w-full box-border border border-transparent hover:bg-brand-strong focus:ring-4 focus:ring-brand-medium shadow-xs font-medium leading-5 rounded-base text-sm px-4 py-2.5 focus:outline-none">
        {isLoading ? <><div className="flex items-center justify-center gap-2">Loading <Spinner size="sm" /></div></> : "Login"}</button>




    </form>



  </>
  )

}
