import React, { useState } from 'react';
// 1. Import sleek components from Mantine Core
import { TextInput, Select, Button, Container, Paper, Title } from '@mantine/core';

function App() {
  // Our Pythonic state dictionary stays exactly the same!
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    role: 'developer',
  });

  // The change handler logic also remains unchanged
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Mantine's Select component passes the 'value' string directly instead of an event object
  const handleSelectChange = (value) => {
    setFormData((prevData) => ({
      ...prevData,
      role: value, // updates the 'role' key directly
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Mantine Form Submitted:', formData);
  };

  return (
    // Container and Paper give us a centered, elevated card UI automatically
    <Container size={420} my={40}>
      <Paper withBorder shadow="md" p={30} radius="md">
        <Title order={2} ta="center" mb="lg">
          Create Account
        </Title>

        <form onSubmit={handleSubmit}>
          {/* Mantine TextInput handles the wrapper, label, and input element all at once */}
          <TextInput
            label="Username"
            placeholder="Your username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
          />

          <TextInput
            label="Email"
            placeholder="you@example.com"
            name="email"
            value={formData.email}
            onChange={handleChange}
            mt="md" // mt means Margin-Top
            required
          />

          {/* Mantine handles dropdown selections elegantly */}
          <Select
            label="Your Role"
            placeholder="Pick one"
            data={[
              { value: 'developer', label: 'Developer' },
              { value: 'designer', label: 'Designer' },
              { value: 'manager', label: 'Manager' },
            ]}
            value={formData.role}
            onChange={handleSelectChange}
            mt="md"
          />

          <Button type="submit" fullWidth mt="xl">
            Register
          </Button>
        </form>
      </Paper>
    </Container>
  );
}

export default App;