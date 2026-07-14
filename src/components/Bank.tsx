import {memo} from "react";

interface BankProps {
    info: { name: string };
}


const Bank = ({info}: BankProps) => {
    console.log(`Rendered Bank component with info: ${info.name}`)
    return (
        <div>
            <h1 className={'font-bold text-8xl text-[gold]'}>Iron Bank of {info .name}</h1>
        </div>
    );
};

export default memo(Bank);