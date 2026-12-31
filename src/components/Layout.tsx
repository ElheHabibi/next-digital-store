import Container from "./Container";
import Navbar from "./Navbar";

interface ILayoutProps {
  children: React.ReactNode;
}

function Layout({ children }: ILayoutProps) {
  return (
    <div>
      <Container>
        <Navbar />
        {children}
      </Container>
    </div>
  );
}

export default Layout;
