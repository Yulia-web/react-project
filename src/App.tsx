import Article from "./components/LessonThree/Article";
import HelloUser from "./components/LessonThree/HelloUser";
import Product from "./components/LessonThree/Product";

function App() {
  return (
    <>
      <HelloUser name="Юлія" />
      <Product name="Ноутбук" price={25000} />
      <Article 
        title="Мій перший пост" 
        content="Сьогодні я почала вчити React і це дуже цікаво 🚀" 
      />
    </>
  );
}

export default App;
