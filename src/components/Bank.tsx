import {memo} from "react";

interface BankProps {
    info: string;
}

const Bank = ({info}: BankProps) => {
    console.log(`Rendered Bank component with info: ${info}`)
    return (
        <div>
            <h1 className={'font-bold text-8xl text-[gold]'}>Iron Bank of {info}</h1>
        </div>
    );
};

export default memo(Bank);