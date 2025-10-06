import React from "react";
import Header from "./components/header";
import About from "./components/about";
import Footer from "./components/footer";
import Blog from "./components/blog";

function App() {
  return (
    <div>
      <Header />
      <main>
        <About />
        <Blog />
      </main>
      <Footer />
    </div>
  );
}

export default App;
