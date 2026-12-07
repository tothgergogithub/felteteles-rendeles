import GradeResults from "./GradeResults"
export default function StundentCards({name, className, languange, projektFinished, github, score}){
    return(
        <>
        <h2>{name}</h2>
        <h3>{className}</h3>
        <p>{languange}</p>
        <p>{projektFinished? "✅ Projekt kész van" : " ⌛ Projekt folyamatban "}</p>
        <p>{github? `Github: ${github}`: "nincs github fiókja"}</p>
        <GradeResults score={score}/>
        </>
    )
        
    
}