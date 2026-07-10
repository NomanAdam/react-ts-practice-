import "./App.css";
import { Card } from "./Card";
import { Counter } from "./Counter";
import { UserList } from "./UserList";

function App() {
 return (
  <>
   <div>
    <Counter label="Label" />
    <Card title="Hello">
     <p>Any content here</p>
    </Card>
    <UserList />
   </div>
  </>
 );
}

export default App;
