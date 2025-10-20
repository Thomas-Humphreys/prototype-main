import Message from "./Message";
import ListGroup from "./components/ListGroup";
//test comment. 
function App() {
  return (
    <div>
      <Message />
      <ListGroup
        title="Cities"
        items={["London", "Doncaster", "Sheffield", "Liverpool", "New Castle"]}
        onSelectItem={(item) => console.log("You picked:", item)}
      />
    </div>
  );
}

export default App;
