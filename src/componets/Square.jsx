import React from "react";

const Square = (props) => {
    return(
        <div className="square" onClick={props.onClick}>
            <h5 className={props.value === "X" ? "turn-x" : "turn-o"}>
                {props.value}
            </h5>
        </div>
    )
}

export default Square;