// import React, { useContext, useState, useEffect } from "react";
// import "./Chat.css";
// import { MyContext } from "./MyContext";
// import ReactMarkdown from "react-markdown";
// import rehypeHighlight from "rehype-highlight";
// import "highlight.js/styles/github-dark.css";

// const Chat = () => {
//   const { newChat, prevChats, reply } = useContext(MyContext);
//   const [latestReply, setLatestReply] = useState("");

//   // detect if reply contains code block
//   const isCodeBlock = reply?.includes("```");

//   useEffect(() => {
//     if (reply === null) {
//       setLatestReply(null);
//       return;
//     }

//     // 🔹 Render code blocks / boilerplate directly
//     if (isCodeBlock) {
//       setLatestReply(reply);
//       return;
//     }

//     // 🔹 Typing animation for normal text only
//     const words = reply.split(" ");
//     let idx = 0;
//     setLatestReply("");

//     const interval = setInterval(() => {
//       setLatestReply(words.slice(0, idx + 1).join(" "));
//       idx++;
//       if (idx >= words.length) clearInterval(interval);
//     }, 40);

//     return () => clearInterval(interval);
//   }, [reply, isCodeBlock]);

//   return (
//     <>
//       {newChat && <h1>Start a New Chat!</h1>}

//       <div className="chats">
//         {/* Render full thread history except last message */}
//         {prevChats?.map((chat, idx) => (
//           <div
//             key={idx}
//             className={chat.role === "user" ? "userDiv" : "gptDiv"}
//           >
//             {chat.role === "user" ? (
//               <p className="userMessage">{chat.content}</p>
//             ) : (
//               <div className="gptMessage">
//                 <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
//                   {chat.content}
//                 </ReactMarkdown>
//               </div>
//             )}
//           </div>
//         ))}

//         {/* Typing / latest reply */}
//         {(latestReply !== null && latestReply !== "") && (
//           <div className="gptDiv" key="typing">
//             <div className="gptMessage">
//               <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
//                 {latestReply}
//               </ReactMarkdown>
//             </div>
//           </div>
//         )}
//       </div>
//     </>
//   );
// };

// export default Chat;

import React, { useContext, useState, useEffect } from "react";
import "./Chat.css";
import { MyContext } from "./MyContext";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

const Chat = () => {
  const { newChat, prevChats, reply } = useContext(MyContext);
  const [latestReply, setLatestReply] = useState("");

  useEffect(() => {
    if (!reply) {
      setLatestReply("");
      return;
    }

    const isCodeBlock = reply.includes("```");

    if (isCodeBlock) {
      setLatestReply(reply);
      return;
    }

    // Typing animation
    const words = reply.split(" ");
    let idx = 0;
    setLatestReply("");

    const interval = setInterval(() => {
      setLatestReply(words.slice(0, idx + 1).join(" "));
      idx++;
      if (idx >= words.length) clearInterval(interval);
    }, 40);

    return () => clearInterval(interval);
  }, [reply]);

  return (
    <>
      {newChat && <h1>Start a New Chat!</h1>}

      <div className="chats">
        {prevChats?.map((chat, idx) => (
          <div
            key={idx}
            className={chat.role === "user" ? "userDiv" : "gptDiv"}
          >
            <div className={chat.role === "user" ? "userMessage" : "gptMessage"}>
              <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
                {chat.content}
              </ReactMarkdown>
            </div>
          </div>
        ))}

        {/* Typing animation */}
        {latestReply && !prevChats.some(c => c.content === latestReply) && (
          <div className="gptDiv">
            <div className="gptMessage">
              <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
                {latestReply}
              </ReactMarkdown>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default Chat;
