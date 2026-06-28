// import {putQuote} from "../quote/quoteSlice.ts";
// import type {AppDispatch} from "../../app/store.ts";
import {createAsyncThunk} from "@reduxjs/toolkit";

export const fetchQuote = createAsyncThunk('qute/fetch',
    async () => {
    const response = await fetch('https://api.gameofthronesquotes.xyz/v1/random');
    const data = await response.json();
return data.sentence;
}
)

// export const fetchQuote = () => ((dispatch: AppDispatch ) => {
//     dispatch(putQuote('Fetching quote...'));
//     fetch('https://api.gameofthronesquotes.xyz/v1/random')
//         .then(response => response.json())
//         .then(data => dispatch(putQuote(data.sentence)))
//         .catch(error => {
//             console.error(error);
//             dispatch(putQuote('Error fetching quote'));
//         });
// })