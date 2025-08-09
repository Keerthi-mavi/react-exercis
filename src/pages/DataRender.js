import React, { useState, useEffect } from 'react';
import useFetchData from '../useFetchData';

export default function DataRender() {
    const { data } = useFetchData('https://dummyjson.com/users');
    const [selected, setSelected] = useState(null);
    const res = data.users;
    const clickHandler = (id) => {
        console.log(id);
        setSelected(id);
    };
    return (
        <div>
            <ul>
                {res &&
                    res.map((ele) => (
                        <li
                            key={ele.id}
                            onClick={() => clickHandler(ele.id)}
                            style={{
                                backgroundColor: selected == ele.id ? 'green' : 'white',
                                margin: '2px',
                            }}
                        >
                            {ele.firstName}
                        </li>
                    ))}
            </ul>
        </div>
    );
}
