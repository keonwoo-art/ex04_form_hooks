import { useState } from "react"
import CheckBox03Com, {CheckComponent}  from "../components/CheckBox03Com"

const initalCheckboxs = [
    {key : 1, label:"게임", isChecked: false},
    {key : 2, label:"멍", isChecked: false},
    {key : 3, label:"잠", isChecked: false},
]

const CheckBox03Con = () => {
    const [hobby, setHobby] = useState(initalCheckboxs)
    const [isChecked, setIsChecked] = useState(true)
    const onChange = () => {
        setIsChecked( !isChecked)
    }

/*const onChangeHobby = (e) => {
    //console.log(e.target)
    //console.log(hobby[0]['key'] == e.target.id)
    const arr = [...initalCheckboxs];
    if(e.target.id === "1"){
        //const arr=[...initalCheckboxs];
        arr[0]["isChecked"] = !arr[0]["isChecked"]
       //setHobby(arr)
    }else if(e.target.id === "2"){
        //const arr=[...initalCheckboxs];
        arr[1]["isChecked"] = !arr[1]["isChecked"]
        //setHobby(arr)
    }else if(e.target.id === "3"){
        //const arr=[...initalCheckboxs];
        arr[2]["isChecked"] = !arr[2]["isChecked"]
        //setHobby(arr)
    }
    setHobby(arr)
} */

const onChangeHobby = (e) => {
    // 1. 클릭된 요소의 ID를 숫자로 변환 (e.target.id는 문자열임)
    const targetId = Number(e.target.id);
    // 2. 기존 hobby 배열을 돌면서(map), ID가 같은 녀석만 반환(!) 처리
    const newHobby = hobby.map(item => 
        item.key === targetId 
            ? { ...item, isChecked: !item.isChecked } // ID가 같으면 반전
            : item                                    // 다르면 그대로 유지
    );
    // 3. 상태 업데이트
    setHobby(newHobby);
};

    return(<>

        <CheckComponent onChangeHobby={onChangeHobby} hobby = {hobby} />
        <hr />
        <CheckBox03Com onChange={onChange} isChecked ={isChecked}/>
    </>)
}

export default CheckBox03Con ;