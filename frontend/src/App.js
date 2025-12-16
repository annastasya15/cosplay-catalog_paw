import CostumeForm from "./components/CostumeForm";
import CostumeList from "./components/CostumeList";

function App() {
  return (
    <div style={{ padding: 20 }}>
      <h1>Cosplay Catalog</h1>
      <CostumeForm />
      <CostumeList />
    </div>
  );
}

export default App;
