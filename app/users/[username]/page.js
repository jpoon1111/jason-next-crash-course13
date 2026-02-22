"use client"
import {useParams} from "next/navigation"

export default function User(){
       const {username} = useParams()

        console.log(username)

    return (
        <h1>This is user: {username}</h1>
    )   
}