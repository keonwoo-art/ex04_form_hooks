import { useState } from "react";
import Input01Com from "../components/Input01Com";

const Input01Con = () => {
    const [input, setInput] = useState(
        {username : "연습", addr : "" }
    )


    const onChange22 = (e) => {
        //console.log(e.target.value)
        //console.log(e.target.name)
        //if(e.target.name == "username")
        //setInput( {username: e.target.value, addr : ""})
        setInput( {...input, [e.target.name] : e.target.value } )
    }
    const onSubmit01 = (e) =>{
        e.preventDefault();
        //alert("실행???")
        console.log("사용자 입력값")
        console.log(input)
    }

    return(<>
    <Input01Com onChange2={onChange22} onSubmit02 = {onSubmit01} input2={input}   />
    </>)
}

export default Input01Con;