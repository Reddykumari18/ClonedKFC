import React from "react";
import Navbar from "./components/Navbar";
import Menu from "./components/Menu";
import About from "./components/About";
import Footer from "./components/Footer";
class ClassKfcFile extends React.Component {
  render() {
    return (
      <>
        <Navbar />
        <Menu />
        <About />
        <Footer />
      </>
    );
  }
}
export default ClassKfcFile;