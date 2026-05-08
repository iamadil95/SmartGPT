import "./Sidebar.css";

function Sidebar() {
    return (
        <section className="sidebar">
            {/*  new chat button*/}
            <button>
                <img src="/src/assets/blacklogo.png" alt="gpt logo" className="logo"></img>
                <span> <i className="fa-solid fa-pen-to-square"></i></span>
            </button>
            {/*history of chats*/}
            <ul className="history">
                <li>
                    History 1
                </li>

            </ul>
            {/* sign out button*/}
            <div className="sign">
                <p>By Adil  &hearts;</p>
            </div>
        </section>
    )
}

export default Sidebar;  