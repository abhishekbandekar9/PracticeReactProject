import react,{useActionState} from 'react'

const ActionStateExam=()=>{


    const submitData=async (prevData,formData)=>{

        let nameV=formData.get('username')
        let passV=formData.get('password')
        await new Promise(res=>setTimeout(res,2000))
        if(nameV && passV)
{
    return { 'msg':"login successfull"}
}else{
    return { 'error':"login failed"}
}

    }

 const [data,action,pending]=useActionState(submitData,undefined)

    return(
        <>
        <form action={action}>
        <label htmlFor="username">User Name</label>
        <input name="username"  ></input>
        <label htmlFor="password">Password</label>
        <input name="password" type="password"></input>
        <hr></hr>
        <button disabled={pending}>Submit</button>
        {
            data?.error && <h1>{data.error}</h1>
        }
        {
            data?.msg && <h1>{data.msg}</h1>
        }
        </form>
        </>
    )

}
export default ActionStateExam;