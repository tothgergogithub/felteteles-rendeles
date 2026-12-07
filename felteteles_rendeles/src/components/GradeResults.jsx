export default function GradeResults({score}){
    if(score>=90 && score<=100){
        return(
            <p>Jeles</p>
        )
    }
    else if(score<=89 && score>=80){
        return(
            <p>Jó</p>
        )
    }
     else if(score<=79 && score>=65){
        return(
            <p>Közepes</p>
        )
    }
     else if(score<=64 && score>=50){
        return(
            <p>Elégséges</p>
        )
    }
     else if(score<=49 && score>=0){
        return(
            <p>Elégtelen</p>
        )
    }
        
    
}