// const heading = React.createElement("h1",{id:"heding"},"hello vinayak");
// 
// 
// console.log(heading);

const parent =React.createElement("div",{id:"parent"},[
    React.createElement('div',{id:'child1'},[
        React.createElement('h1',{id:'he'},'hello child 1'),
        React.createElement('h1',{id:'he1'},'hello child 2'),
    ]),
    React.createElement('div',{id:'child2'},[
        React.createElement('h1',{id:'he'},'hello child 3'),
        React.createElement('h1',{id:'he1'},'hello child 4'),
    ])
]
    
    );
    const root = ReactDOM.createRoot(document.getElementById("root"));
    root.render(parent);