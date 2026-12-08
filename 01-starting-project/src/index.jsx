/**
 * Challenge: Set up a React app from scratch again.
 * This time, try rendering an unordered list with 2-3 list items inside
 * with why you're excited to be learning React.
 */
import ReactDOM from "react-dom/client"
import MainContent from "./components/mainContent"
import Heading from "./components/heading"
import Footer from "./components/footer"

const root = ReactDOM.createRoot(document.getElementById("root"))
root.render(
    <div id="components">
        <img src="/src/assets/react-logo.png"/>
        <Heading />
        <MainContent />
        <Footer name="Avishek Datta" />
    </div>
)