import {memo} from "react";

interface BankProps {
    info: {
        current: { name: string }
    };
}


const Bank = ({info}: BankProps) => {
    console.log(`Rendered Bank component with info: ${info.current.name}`)
    return (
        <div>
            <h1 className={'font-bold text-8xl text-[gold]'}>Iron Bank of {info.current.name}</h1>
        </div>
    );
};

export default memo(Bank);