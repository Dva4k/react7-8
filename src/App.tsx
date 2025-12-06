
import "./App.css";
import MultiForm from "./Form";
import InfoCard from "./InfoCard";

const  App = ()=> {
  return (
    <>
      <InfoCard
        title="Карточка юзера"
        age={20}
        isActive={true}
        description="Обучение TypeScript"
        data="03.11.2025"
        result="Готово"
        tags={["React", "TS", "Vite"]}
        pair={["ID", 777]}
        user={{ name: "Виктор", role: "Admin" }}
        value={52}
        status="online"
      />
       <div style={{ padding: "20px" }}>
      <MultiForm />
    </div>
    </>
  );
}

export default App;
