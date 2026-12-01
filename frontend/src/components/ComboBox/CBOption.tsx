import styles from "./ComboBox.module.css"
import { cores, fontes } from "../../pallete"

interface CBOptionProps {
    value: string
}

export default function CBOption({value}: CBOptionProps){
    const option = (
        <option 
        value={value}
        className={styles.customOption}
        style={{
            fontFamily: fontes.sans,
            fontSize: 12, 
            fontWeight: 700, 
            color: cores.palmLeaf, 
            letterSpacing: "0.06em",
            textTransform: "uppercase",
            background: cores.card,
        }}
        >
            {value}
        </option>
    )
    return option
}