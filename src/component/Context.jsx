import { createContext } from 'react';


export const GranpaContext = createContext({
    money: 0,
    bank: "",
    accountNumber: "",
    password: ""
});