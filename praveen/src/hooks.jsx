import React, { useState } from "react";
function Reacthooks(){
    const[Count,updateCount]=useState(0);
    return(
        <div>
            <h1>
                clicked the button{Count}
            </h1>
        </div>
    )
}