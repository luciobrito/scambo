import styles from "./ComboBox.module.css"
import { cores, fontes } from "../../pallete"
import CBOption from "./CBOption"
import type { ChangeEvent } from "react"

interface ComboBoxProps {
    label: string,
    labelText: string,
    id: string,
    name: string,
    values: string[],
    onChange : (e : ChangeEvent<HTMLSelectElement>) => void
}

export default function ComboBox({label, labelText, id, name, values, onChange}: ComboBoxProps){
    const comboBox = (
        <div className={styles.container}>  
            <label 
            style={{ fontFamily: fontes.sans, fontSize: 11, fontWeight: 700, color: cores.palmLeaf, letterSpacing: "0.06em", textTransform: "uppercase" }}
            htmlFor={label}
            >
                {labelText}
                </label>
            <select 
                id={id} 
                name={name} 
                className={styles.customCombobox}
                style={{
                    fontFamily: fontes.sans,
                    fontSize: 11, 
                    fontWeight: 700, 
                    color: cores.bg, 
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    background: cores.mutedOlive,
                    border: `1px solid ${cores.drySage}`,
                    
                    }}
                    onChange={onChange}
                >
                    {values?.map((value) => (<CBOption value={value} key={value+'123'}/>))}
                    {/* <option style={{background: "red"}} value="novo">Novo</option>
                    <option value="pouco-usado">Pouco Usado</option>
                    <option value="usado">Usado</option> */}
                    
            </select>
        </div>
    )

    return comboBox
}