const categories = [
"Programming",
"Music",
"Gaming",
"News",
"Technology",
"Movies"
];

const Filters = ({ setCategory }) => {

return (

<div className="filters">

{categories.map((cat)=>(
<button key={cat} onClick={()=>setCategory(cat)}> {cat} </button>
))}

</div>
);
};

export default Filters;