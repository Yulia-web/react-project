import Article from "./components/LessonThree/Article";
import HelloUser from "./components/LessonThree/HelloUser";
import Product from "./components/LessonThree/Product";
import Counter from "./components/LessonFour/Counter";
import NameInput from "./components/LessonFour/NameInput";
import TodoList from "./components/LessonFour/TodoList";

function App() {
  return (
    <>
      <HelloUser name="Юлія" />
      <Product name="Ноутбук" price={25000} />
      <Article 
        title="Мій перший пост" 
        content="Сьогодні я почала вчити React і це дуже цікаво 🚀" 
      />

      <Counter />
      <NameInput />
      <TodoList />
    </>
  );
}

export default App;
