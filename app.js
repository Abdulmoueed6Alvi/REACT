let a = React.createElement("h1", { id: "title", className: "Abc", style: { color: "blue", background: "lightgray" } }, "Hello World", "ASDASD ");
let b = React.createElement("h1", { id: "title", className: "Abc", style: { color: "blue", background: "lightgray" } }, " HI i am abdulmoueed");

let c = React.createElement("div", { id: "container" }, a, b);


let d = ReactDOM.createRoot(document.getElementById("root"));
d.render(c);  