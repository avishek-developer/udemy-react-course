/**
 * Challenge: Set up a React app from scratch again.
 * This time, try rendering an unordered list with 2-3 list items inside
 * with why you're excited to be learning React.
 */
import ReactDOM from "react-dom/client"
import MainContent from "./mainContent"

const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(
    <MainContent />
)