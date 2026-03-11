function Users() {
  const users = [
    { id: 1, name: "Valentina Perez", email: "valentina@email.com" },
    { id: 2, name: "Maria Gomez", email: "maria@email.com" },
    { id: 3, name: "Valentina Narvaez", email: "valen@email.com" },
  ];

  return (
    <div>
      <h2>Lista de Usuarios</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Correo</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Users;