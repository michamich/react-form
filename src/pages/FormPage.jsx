import { useState, useEffect } from 'react';
import { TextInput, Select, Button, Container, Paper, Title, Loader, Text } from '@mantine/core';

function Form() {
  // 1. Existing form data state
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    role: '', // starts empty until roles are loaded
  });

  // 2. New states for dynamic API data and UI indicators
  const [roleOptions, setRoleOptions] = useState([]);
  const [isLoadingRoles, setIsLoadingRoles] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState(null);

  // 3. GET request: Fetch dropdown data when the component loads
  useEffect(() => {
    async function fetchRoles() {
      try {
        // Replace with your actual GET endpoint
        const response = await fetch('https://api.example.com/v1/roles');
        
        if (!response.ok) {
          throw new Error('Failed to fetch roles from server');
        }
        
        const data = await response.json(); 
        // Expecting data format: [{ value: 'developer', label: 'Developer' }, ...]
        setRoleOptions(data);
        
        // Auto-select the first role as a default if data exists
        if (data.length > 0) {
          setFormData(prev => ({ ...prev, role: data[0].value }));
        }
      } catch (error) {
        console.error("Error fetching roles:", error);
        setRoleOptions([
              { value: 'developer', label: 'Developer' },
              { value: 'designer', label: 'Designer' },
              { value: 'manager', label: 'Manager' },
            ])
        setApiError("Could not load roles. Please try again later.");
      } finally {
        setIsLoadingRoles(false); // Stop showing the loading indicator
      }
    }

    fetchRoles();
  }, []); // The empty array [] means "run this exactly once when the component mounts"

  // Standard input change handlers
  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (value) => {
    setFormData((prev) => ({ ...prev, role: value }));
  };

  // 4. POST request: Send form data to the backend on submit
  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSubmitting(true);
    setApiError(null);

    try {
      // Replace with your actual POST endpoint
      const response = await fetch('https://api.example.com/v1/users', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', // Tells backend we are sending JSON data
        },
        body: JSON.stringify(formData), // Python's equivalent of json.dumps(form_data)
      });

      if (!response.ok) {
        throw new Error('Server rejected the form submission');
      }

      const result = await response.json();
      alert('Account created successfully!');
      console.log('Backend response:', result);
      
    } catch (error) {
      console.error("Submission error:", error);
      setApiError("Failed to save data. Please check your network connection.");
    } finally {
      setIsSubmitting(false); // Enable the submit button again
    }
  };

  return (
    <Container size={420} my={40}>
      <Paper withBorder shadow="md" p={30} radius="md">
        <Title order={2} ta="center" mb="lg">
          Create Account
        </Title>

        {apiError && (
          <Text c="red" size="sm" mb="md" ta="center">
            {apiError}
          </Text>
        )}

        <form onSubmit={handleSubmit}>
          <TextInput
            label="Username"
            placeholder="Your username"
            name="username"
            value={formData.username}
            onChange={handleChange}
            disabled={isSubmitting}
            required
          />

          <TextInput
            label="Email"
            placeholder="you@example.com"
            name="email"
            value={formData.email}
            onChange={handleChange}
            mt="md"
            disabled={isSubmitting}
            required
          />

          {/* Mantine handles the loading state beautifully out of the box */}
          <Select
            label="Your Role"
            placeholder={isLoadingRoles ? "Loading roles..." : "Pick one"}
            data={roleOptions}
            value={formData.role}
            onChange={handleSelectChange}
            mt="md"
            disabled={isLoadingRoles || isSubmitting}
            rightSection={isLoadingRoles ? <Loader size="xs" /> : null}
          />

          {/* Setting loading={isSubmitting} automatically disables the button and loops a spinner */}
          <Button type="submit" fullWidth mt="xl" loading={isSubmitting}>
            Register
          </Button>
        </form>
      </Paper>
    </Container>
  );
}

export default Form;