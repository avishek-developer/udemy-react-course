/**
 * Challenge: Set up a React app from scratch again.
 * This time, try rendering an unordered list with 2-3 list items inside
 * with why you're excited to be learning React.
 */
import ReactDOM from "react-dom/client"

const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(<div>
               <p>Hello</p>
               <ul>
                 <li>It is for FE development</li>
                 <li>It is to be able to do web development</li>
                 <li>It is cool</li>
               </ul>
            </div>)