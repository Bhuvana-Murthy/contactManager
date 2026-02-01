import { useEffect, useState } from "react";

import "./App.css";

interface Contact {
  id: number;
  name: string;
  email: string;
  phone: string;
}

function App() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const fetchContacts = async () => {
    try {
      const response = await fetch("http://localhost:3000/contacts");
      const data = await response.json();
      setContacts(data);
    } catch (error) {
      console.error("Error fetching contacts:", error);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  return (
    <>
      <h1>Contact Manager App</h1>
      <h6>List of contacts</h6>
      {/* <button onClick={fetchContacts}>Fetch Contacts</button> */}
      <ul>
        {contacts.map((contact) => (
          <li key={contact.id}>
            {contact.name} - {contact.email} - {contact.phone}
          </li>
        ))}
      </ul>
    </>
  );
}

export default App;
