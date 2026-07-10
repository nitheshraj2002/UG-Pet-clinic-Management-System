import React from "react";
import Table from 'react-bootstrap/Table';

export const TableCom = ({ data, handler }) => {
  return (
    <div>
      <h1 className="Details">Schedule Details</h1>
      <Table striped bordered hover style={{color: "white"}}>
      <thead>
        <tr>
          <th> Name</th>
          <th>Email</th>
          <th>Service</th>
          <th>Edit</th>
          <th>Delete</th>
        </tr>
        </thead>
        <tbody>
        {data.map((item) => {
          return (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.Service}</td>
              <td>
                <button onClick={() => handler(item.id, "edit")}>Edit</button>
              </td>
              <td>
                <button onClick={() => handler(item.id, "delete")}>Delete </button>
              </td>
            </tr>
          );
        })}
        </tbody>
      </Table>
    </div>
  );
};
