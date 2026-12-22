// import llm from "./groq.service.js";

// export const constract = async (req, res) => {
//     try {

//         const { ques } = req.body;

//         if (!ques) {
//             return res.status(400).json({
//                 message: "Question is required"
//             });
//         }

//         // Streaming headers
//         res.setHeader("Content-Type", "text/plain; charset=utf-8");
//         res.setHeader("Transfer-Encoding", "chunked");
//         res.setHeader("Cache-Control", "no-cache");
//         res.setHeader("Connection", "keep-alive");

//         // LLM stream
//         const stream = await llm.stream([
//             {
//                 role: "user",
//                 content: ques
//             }
//         ]);

//         // Send each chunk immediately
//         for await (const chunk of stream) {

//             const content = chunk.content;

//             if (content) {
//                 res.write(content);
//             }
//         }

//         // Finish response
//         res.end();

//     } catch (err) {

//         console.log(err);

//         if (!res.headersSent) {
//             return res.status(500).json({
//                 message: err.message
//             });
//         }

//         res.end();
//     }
// };


import userMemory from "../models/userMemory.model.js"
import UserMemory from "../models/userMemory.model.js"

import llm from "./groq.service.js"

export const getUserMemory = async (userId)=>{

    const memory= await userMemory.findOne({userId})

    return memory?.facts || [];

}

export const extractMemory = async (message)=>{

const prompt =`
You are a user momoty extraction system.

Extract only userful long-term facts from this massage.

Examples: 
-user is learning React.
-User is prepairing govt exam.
-User wants to become a software devloper.

Ignore:
-temporary questions
-Greetings
-Random conversations
-Uncofirmed assumptions

Return ONLY valid JSON:
{
"facts" : ["fact 1","fact 2"]
}
message:${message}

`;

const response = await llm.invoke(prompt);

try{
    const content= response.content;

    const jsonText = content
    .toString()
    .replace(/```json|```/g,"")
    .trim()
    const result = JSON.parse(jsonText);

    return Array.isArray(result.facts)
    ? result.facts
    : [];

}catch (error){
    console.log("memory extraction error: ", error.message)
    return []
}

};

export const saveMemory = async (userId,newfacts)=>{

    if(!newfacts.length) return;

    await UserMemory.findOneAndUpdate({userId},{
        $addToSet:{
            facts:{
                $each:newfacts
            }
        },
        $set:{
            updatedAt:new Date()
        }
    },{
        upsert:true,
        new:true
    }
);
};