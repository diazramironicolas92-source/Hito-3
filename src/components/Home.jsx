import Header from "./Header";
import CardPizza from "./CardPizza";
import { pizzas } from "../pizzas";

const Home = () => {
  return (
    <>
      <Header />

      <main className="container my-4">
        <div className="row g-4">
          {pizzas.map((pizza) => (
            <div className="col-12 col-md-4" key={pizza.id}>
              <CardPizza
                nombre={pizza.name}
                precio={pizza.price}
                ingredientes={pizza.ingredients}
                img={pizza.img}
                // desc={pizza.desc}
              />
            </div>
          ))}
        </div>
      </main>
    </>
  );
};

export default Home;