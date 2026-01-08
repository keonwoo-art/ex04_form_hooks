const Input01Com = ( {onChange2, onSubmit02, input2} ) => {
    return(<>
        <form onSubmit={onSubmit02}  action="https://www.naver.com">
            <input type="text" value={input2.username} name="username" onChange={onChange2} /><br />
            <input type="text" value={input2.addr} name="addr" onChange={onChange2} /><br />
            <input type="submit" value="input" />
            <input type="button" value="input2" />
            <button type="button">btn</button>
            <button type="submit">submit</button>
            <button>notype</button>
        </form>
    </>)
}

export default Input01Com;