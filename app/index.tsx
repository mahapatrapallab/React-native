import { Redirect } from "expo-router";


export default function appRoot(){
    
    return (
        <Redirect href={'/profile'}/>
    )
}