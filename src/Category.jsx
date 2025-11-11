import React from "react";
import { useState } from "react";

const Category = () => {

    const data = [
        { Category: "color", name: "blue" },
        { Category: "color", name: "red" },
        { Category: "color", name: "purple" },
        { Category: "color", name: "yellow" },
        { Category: "color", name: "pink" },
        { Category: "car", name: "BMW" },
        { Category: "car", name: "sedan" },
        { Category: "car", name: "Tata" },
        { Category: "car", name: "sujuki" },
        { Category: "car", name: "GMC" },
        { Category: "phone", name: "apple" },
        { Category: "phone", name: "oneplus" },
        { Category: "phone", name: "motorola" },
        { Category: "phone", name: "oppo" },
        { Category: "phone", name: "vivo" },
    ];
    const [list, setlist] = useState(data);

    const myfunction = (Category) => {
        if (Category == "all") {
            setlist(data);
        }
        else {
            const filds = data.filter((item) => item.Category == Category);
            setlist(filds)
        }
    };


    return (
        <>
            <button onClick={() => myfunction("all")}>All</button>
            <button onClick={() => myfunction("color")}>Color</button>
            <button onClick={() => myfunction("car")}>Car</button>
            <button onClick={() => myfunction("phone")}>Phone</button>


            {list.map((item, index) => (
                <tr>
                    <td>{item.name}</td>
                    <td>{item.Category}</td>
                </tr>
            ))}
        </>

    );
}
export default Category;