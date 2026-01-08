const CheckBox03Com = (  {isChecked, onChange} ) => {
    return (<>
        확인 <input type="checkbox" onChange={onChange}  checked={isChecked} />
    </>)
}

export const CheckComponent = ( {hobby, onChangeHobby}) => {
    //console.log(hobby)
    return ( <>
        {hobby.map(dd => <span key={dd.key}>
            <label>{dd.label}</label>
            <input id={dd.key} type="checkbox" onChange={onChangeHobby} checked={dd.isChecked} />
            </span>)}
    </>)
}
export default CheckBox03Com;