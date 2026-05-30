import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { Container, Button, Group } from '@mantine/core';

import Home from './pages/Home';
import FormPage from './pages/FormPage'; // This would hold your Mantine form
import About from './pages/About';

function App() {
  return (
    // BrowserRouter activates the routing capabilities for everything inside it
    <BrowserRouter>
      <Container size="md" my="xl">
        
        {/* A simple navigation bar */}
        <header style={{ marginBottom: '40px', borderBottom: '1px solid #eee', paddingBottom: '10px' }}>
          <Group gap="md">
            {/* CRITICAL: Use <Link> instead of <a href="..."> to prevent full page reloads! */}
            <Button component={Link} to="/" variant="subtle">Home</Button>
            <Button component={Link} to="/register" variant="subtle">Register Form</Button>
            <Button component={Link} to="/about" variant="subtle">About</Button>
          </Group>
        </header>

        {/* Routes acts like a switch statement, looking at the URL and picking ONE Route to display */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/register" element={<FormPage />} />
          <Route path="/about" element={<About />} />
        </Routes>

      </Container>
    </BrowserRouter>
  );
}

export default App;